package helper

import io.temporal.activity.ActivityInterface
import io.temporal.activity.ActivityOptions
import io.temporal.client.WorkflowClient
import io.temporal.client.WorkflowOptions
import io.temporal.common.RetryOptions
import io.temporal.worker.WorkerFactory
import io.temporal.workflow.QueryMethod
import io.temporal.workflow.SignalMethod
import io.temporal.workflow.Workflow
import io.temporal.workflow.WorkflowInterface
import io.temporal.workflow.WorkflowMethod
import java.time.Duration

/** The approval and payment steps as one durable workflow. It waits for a person's decision for the approval time.
 *  Approve: decide, then execute once. Deny: decide. No answer: the request expires. Silence never approves. */
@WorkflowInterface
interface PaymentWorkflow {
    @WorkflowMethod
    fun run(requestId: String, userId: String): String

    @SignalMethod
    fun decide(approverId: String, approve: Boolean)

    @QueryMethod
    fun status(): String
}

/** The database steps. Each one is safe to retry: decide changes only a PENDING row, and execute pays once per key. */
@ActivityInterface
interface PaymentActivities {
    fun decide(requestId: String, approverId: String, approve: Boolean): String
    fun execute(requestId: String): String
    fun expire(requestId: String): String
}

class PaymentWorkflowImpl : PaymentWorkflow {
    private val steps = Workflow.newActivityStub(PaymentActivities::class.java, ActivityOptions.newBuilder()
        .setStartToCloseTimeout(Duration.ofSeconds(30))
        .setRetryOptions(RetryOptions.newBuilder().setMaximumAttempts(3).build()).build())
    private var approver: String? = null
    private var approved = false
    private var status = "AWAITING_APPROVAL"

    override fun run(requestId: String, userId: String): String {
        val answered = Workflow.await(Duration.ofSeconds(Payments.APPROVAL_TTL.toLong())) { approver != null }
        if (!answered) {
            status = steps.expire(requestId)
            return status
        }
        status = steps.decide(requestId, approver!!, approved)
        if (status == "APPROVED") status = "EXECUTED ${steps.execute(requestId)}"
        return status
    }

    override fun decide(approverId: String, approve: Boolean) {
        if (approver == null) { approver = approverId; approved = approve }    // the first tap wins
    }

    override fun status() = status
}

/** A refusal is an answer, not a crash: it comes back as text, so Temporal does not retry it. */
class PaymentActivitiesImpl(private val payments: Payments) : PaymentActivities {
    private fun refusedAs(block: () -> String) = try { block() } catch (e: Refused) { "REFUSED ${e.message}" }
    override fun decide(requestId: String, approverId: String, approve: Boolean) = refusedAs { payments.decide(requestId, approverId, approve) }
    override fun execute(requestId: String) = refusedAs { payments.execute(requestId)["payment_id"] as String }
    override fun expire(requestId: String) = payments.expire(requestId)
}

/** Starts, signals and reads payment workflows. The worker runs in this process. */
class Workflows(private val client: WorkflowClient, factory: WorkerFactory, payments: Payments, start: Boolean = true) {
    companion object { const val QUEUE = "bill-pay-helper" }

    init {
        factory.newWorker(QUEUE).apply {
            registerWorkflowImplementationTypes(PaymentWorkflowImpl::class.java)
            registerActivitiesImplementations(PaymentActivitiesImpl(payments))
        }
        if (start) factory.start()
    }

    fun start(requestId: String, userId: String) {
        client.newUntypedWorkflowStub("PaymentWorkflow", WorkflowOptions.newBuilder().setTaskQueue(QUEUE).setWorkflowId(requestId).build())
            .start(requestId, userId)
    }

    fun decide(requestId: String, approverId: String, approve: Boolean) =
        client.newUntypedWorkflowStub(requestId).signal("decide", approverId, approve)

    fun result(requestId: String): String = client.newUntypedWorkflowStub(requestId).getResult(String::class.java)

    fun terminate(requestId: String) = runCatching { client.newUntypedWorkflowStub(requestId).terminate("cleanup") }
}
