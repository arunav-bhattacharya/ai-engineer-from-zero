package helper

import io.agroal.api.AgroalDataSource
import io.quarkus.runtime.StartupEvent
import jakarta.enterprise.context.ApplicationScoped
import jakarta.enterprise.event.Observes
import jakarta.ws.rs.Consumes
import jakarta.ws.rs.POST
import jakarta.ws.rs.Path
import jakarta.ws.rs.PathParam
import jakarta.ws.rs.Produces
import jakarta.ws.rs.core.MediaType
import org.eclipse.microprofile.config.inject.ConfigProperty
import org.jboss.resteasy.reactive.RestResponse
import org.jboss.resteasy.reactive.server.ServerExceptionMapper
import java.util.Optional

/** The Quarkus service: one Postgres pool (pgvector inside) shared by retrieval, the payment tables and the workflow steps. */
@ApplicationScoped
class HelperService(ds: AgroalDataSource, @ConfigProperty(name = "helper.seed") private val seedFile: Optional<String>) {
    val db = Db(ds)
    val payments = Payments(db)
    val tools = Tools(db, payments)
    val store = PolicyStore(db)
    val grader = Grader(db, store)
    val tracing = Tracing()
    val recording: Recording by lazy { Fixtures.recording() }
    var workflows: Workflows? = null
    private var current: Helper? = null

    fun onStart(@Observes event: StartupEvent) {
        seedFile.ifPresent { reset(java.nio.file.Path.of(it)) }
    }

    /** A fresh database: the schema, the seed rows and the recorded policy passages. */
    fun reset(seed: java.nio.file.Path) {
        db.reset()
        Seed.load(db, seed)
        store.ingest(recording.passages)
        tracing.clear()
        current = null
    }

    fun helper(): Helper = current ?: run {
        val payees = db.rows("SELECT DISTINCT payee FROM bills ORDER BY payee").map { it["payee"] as String }
        Helper(ModelClient(RecordedTransport(recording, payees), recording.model), store, tools, tracing, workflows).also { current = it }
    }

    fun use(workflows: Workflows?) { this.workflows = workflows; current = null }
}

class AskBody { var message: String = ""; var userId: String = "u-100" }
class DecideBody { var approverId: String = ""; var approve: Boolean = false }

@Path("/helper")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
class HelperResource(private val svc: HelperService) {
    @POST
    @Path("/ask")
    fun ask(body: AskBody): Turn = svc.helper().handle(body.message, body.userId)

    /** The app's Approve or Deny button. With a workflow, it signals it; without one, it calls the rules directly. */
    @POST
    @Path("/requests/{id}/decide")
    fun decide(@PathParam("id") id: String, body: DecideBody): Map<String, String> {
        val flows = svc.workflows
        if (flows != null) {
            flows.decide(id, body.approverId, body.approve)
            return mapOf("request_id" to id, "status" to flows.result(id))
        }
        val status = svc.payments.decide(id, body.approverId, body.approve)
        val paid = if (status == "APPROVED") " " + svc.payments.execute(id)["payment_id"] else ""
        return mapOf("request_id" to id, "status" to status + paid)
    }

    /** A rule that says no is an answer for the app, not a server error: 409 with the reason. */
    @ServerExceptionMapper
    fun refused(e: Refused): RestResponse<Map<String, String>> = RestResponse.status(RestResponse.Status.CONFLICT, mapOf("error" to (e.message ?: "refused")))
}
