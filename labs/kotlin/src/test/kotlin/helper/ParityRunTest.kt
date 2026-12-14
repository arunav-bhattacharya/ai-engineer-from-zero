package helper

import io.quarkus.test.junit.QuarkusTest
import io.temporal.client.WorkflowClient
import io.temporal.client.WorkflowClientOptions
import io.temporal.serviceclient.WorkflowServiceStubs
import io.temporal.serviceclient.WorkflowServiceStubsOptions
import io.temporal.testing.TestWorkflowEnvironment
import io.temporal.worker.WorkerFactory
import jakarta.inject.Inject
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.condition.EnabledIfSystemProperty
import java.nio.file.Files
import java.nio.file.Path

/** The Kotlin side of labs/kotlin/parity.py. It runs only when parity.py passes -Dparity.out and -Dparity.seed.
 *  For each recorded task: a fresh database from the seed, one turn, the graded checks and the database effects.
 *  Then every proposed payment is approved through its workflow, and the effects are read again. Then the drills. */
@QuarkusTest
@EnabledIfSystemProperty(named = "parity.out", matches = ".+")
class ParityRunTest {
    @Inject lateinit var svc: HelperService

    @Test
    fun run() {
        val seed = Path.of(System.getProperty("parity.seed"))
        val target = System.getProperty("parity.temporal").orEmpty()
        var env: TestWorkflowEnvironment? = null
        val (client, factory) = if (target.isNotEmpty()) {
            val stubs = WorkflowServiceStubs.newServiceStubs(WorkflowServiceStubsOptions.newBuilder().setTarget(target).build())
            val c = WorkflowClient.newInstance(stubs, WorkflowClientOptions.newBuilder().setNamespace("default").build())
            c to WorkerFactory.newInstance(c)
        } else TestWorkflowEnvironment.newInstance().also { env = it }.let { it.workflowClient to it.workerFactory }
        val flows = Workflows(client, factory, svc.payments)
        val cases = Fixtures.tasks().map { case ->
            svc.reset(seed)
            svc.use(flows)
            val turn = svc.helper().handle(case["message"].asText())
            val checks = svc.grader.grade(case, turn)
            val db = svc.grader.effects()
            val approvals = turn.requests.map { id -> flows.decide(id, "u-100", true); flows.result(id).substringBefore(" ") }
            linkedMapOf("id" to case["id"].asText(), "route" to turn.route, "guard" to turn.guard, "cards_masked" to turn.cardsMasked,
                "tools" to turn.tools, "sources" to turn.sources, "answer" to turn.answer, "checks" to checks,
                "passed" to checks.values.all { it }, "db" to db, "approvals" to approvals, "approved_db" to svc.grader.effects(),
                "spans" to svc.tracing.names())
        }
        val drills = listOf(Triple("rollback", Drill.recover, "cents"), Triple("rollback", Drill.recover, "none"),
            Triple("rollback_starter", Drill.starter, "cents")).map { (name, recover, fault) ->
            linkedMapOf<String, Any?>("recover" to name) + Drill.result(Drill.run(recover, fault), fault)
        }
        svc.use(null)
        factory.shutdownNow()
        env?.close()
        Files.writeString(Path.of(System.getProperty("parity.out")), Fixtures.json.writerWithDefaultPrettyPrinter()
            .writeValueAsString(mapOf("temporal" to (target.ifEmpty { "in-memory test server" }), "cases" to cases, "drills" to drills)))
    }
}
