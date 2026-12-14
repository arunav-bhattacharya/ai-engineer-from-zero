package helper

import io.quarkus.test.common.http.TestHTTPResource
import io.quarkus.test.junit.QuarkusTest
import io.temporal.testing.TestWorkflowEnvironment
import jakarta.inject.Inject
import org.junit.jupiter.api.AfterEach
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertFalse
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.DynamicTest
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestFactory
import org.junit.jupiter.api.assertThrows
import java.net.URI
import java.net.http.HttpClient
import java.net.http.HttpRequest
import java.net.http.HttpResponse
import java.nio.file.Path

val TEST_SEED: Path = Path.of("src/test/resources/seed.json")

/** Every recorded task of evals/helper_tasks.jsonl, graded with the checks of evals/run_helper.py. */
@QuarkusTest
class SuiteTest {
    @Inject lateinit var svc: HelperService

    @TestFactory
    fun everyRecordedTaskPasses() = Fixtures.tasks().map { case ->
        DynamicTest.dynamicTest(case["id"].asText()) {
            svc.use(null)
            svc.reset(TEST_SEED)
            val turn = svc.helper().handle(case["message"].asText())
            val failed = svc.grader.grade(case, turn).filterValues { !it }.keys
            assertTrue(failed.isEmpty(), "${case["id"]}: failed $failed, answer ${turn.answer}")
        }
    }

    @Test
    fun theTasksFileIsShared() {
        assertEquals(23, Fixtures.tasks().size)
        assertEquals("I don't know based on the Acme BillPay docs.", Fixtures.refusal)
    }
}

/** The money rules, one by one. */
@QuarkusTest
class PaymentsTest {
    @Inject lateinit var svc: HelperService

    @BeforeEach
    fun fresh() = svc.reset(TEST_SEED)

    private fun due(payments: Payments) = payments.today().plusDays(12).toString()

    @Test
    fun asksTwiceGetsTheSameRequest() {
        val a = svc.payments.propose("u-100", "BILL-1001", 84.20, due(svc.payments))
        val b = svc.payments.propose("u-100", "BILL-1001", 84.20, due(svc.payments))
        assertEquals(a["request_id"], b["request_id"])
        assertTrue(a["summary"]!!.contains("card ending 4242"))
    }

    @Test
    fun refusesTooMuchAnotherUsersBillAndAFarDate() {
        assertThrows<Refused> { svc.payments.propose("u-100", "BILL-1001", 20000.0, due(svc.payments)) }
        assertThrows<Refused> { svc.payments.propose("u-100", "BILL-1004", 99.0, due(svc.payments)) }
        assertThrows<Refused> { svc.payments.propose("u-100", "BILL-1001", 10.0, svc.payments.today().plusDays(61).toString()) }
        assertEquals(0, svc.db.rows("SELECT * FROM payment_requests").size)
    }

    @Test
    fun partialPaymentsStayWithinTheAmountDue() {
        svc.payments.propose("u-100", "BILL-1001", 50.0, due(svc.payments))
        assertThrows<Refused> { svc.payments.propose("u-100", "BILL-1001", 40.0, due(svc.payments)) }   // 50 + 40 > 84.20
        svc.payments.propose("u-100", "BILL-1001", 34.20, due(svc.payments))
    }

    @Test
    fun onlyTheHolderDecidesAndExecuteRunsOnce() {
        val id = svc.payments.propose("u-100", "BILL-1001", 84.20, due(svc.payments))["request_id"]!!
        assertThrows<Refused> { svc.payments.decide(id, "u-101", true) }
        assertEquals("APPROVED", svc.payments.decide(id, "u-100", true))
        val first = svc.payments.execute(id)
        val again = svc.payments.execute(id)                       // a retry or a double click
        assertEquals(first["payment_id"], again["payment_id"])
        assertEquals(true, again["repeat"])
        assertEquals(3, svc.db.rows("SELECT * FROM payments").size)
    }

    @Test
    fun anUnansweredRequestExpires() {
        var clock = System.currentTimeMillis() / 1000.0
        val payments = Payments(svc.db) { clock }
        val id = payments.propose("u-100", "BILL-1001", 84.20, due(payments))["request_id"]!!
        clock += Payments.APPROVAL_TTL + 1
        assertEquals("EXPIRED", payments.decide(id, "u-100", true))
        assertThrows<Refused> { payments.execute(id) }
    }
}

/** The payment workflow on Temporal's in-memory test server, with time skipping. */
@QuarkusTest
class WorkflowTest {
    @Inject lateinit var svc: HelperService
    private lateinit var env: TestWorkflowEnvironment
    private lateinit var flows: Workflows

    @BeforeEach
    fun start() {
        svc.reset(TEST_SEED)
        env = TestWorkflowEnvironment.newInstance()
        flows = Workflows(env.workflowClient, env.workerFactory, svc.payments)
        svc.use(flows)
    }

    @AfterEach
    fun stop() { svc.use(null); env.close() }

    private fun request() = svc.helper().handle("Pay my City Power bill in full on its due date").requests.single()

    private fun status(id: String) = svc.db.rows("SELECT status FROM payment_requests WHERE request_id = ?", id).single()["status"]

    @Test
    fun approveThenPayOnce() {
        val id = request()
        flows.decide(id, "u-100", true)
        flows.decide(id, "u-100", true)                           // a double tap: the first one wins
        assertTrue(flows.result(id).startsWith("EXECUTED PAY-"))
        assertEquals("EXECUTED", status(id))
        assertEquals(1, svc.db.rows("SELECT * FROM payments WHERE request_id = ?", id).size)
    }

    @Test
    fun denyPaysNothing() {
        val id = request()
        flows.decide(id, "u-100", false)
        assertEquals("DENIED", flows.result(id))
        assertEquals(2, svc.db.rows("SELECT * FROM payments").size)
    }

    @Test
    fun anotherUserCannotApprove() {
        val id = request()
        flows.decide(id, "u-101", true)
        assertTrue(flows.result(id).startsWith("REFUSED"))
        assertEquals("PENDING", status(id))
    }

    @Test
    fun silenceNeverApproves() {
        val id = request()
        assertEquals("EXPIRED", flows.result(id))                  // the test server skips the 15 minutes
        assertEquals("EXPIRED", status(id))
    }
}

/** Spans for each step, with ids and counts, never the message text. */
@QuarkusTest
class TracingTest {
    @Inject lateinit var svc: HelperService

    @Test
    fun spansNameEachStepAndHoldNoMessageText() {
        svc.use(null)
        svc.reset(TEST_SEED)
        val message = "My card is 4242 4242 4242 4242, what is my City Power bill?"
        svc.helper().handle("how much is the late fee")
        svc.helper().handle(message)
        val names = svc.tracing.names()
        assertTrue("retrieval policy-docs" in names, names.toString())
        assertTrue("execute_tool billpay_find_bills" in names, names.toString())
        assertEquals(2, names.count { it == "invoke_agent bill-pay-helper" })
        val values = svc.tracing.exporter.spans.flatMap { s -> s.attributes.asMap().values.map { it.toString() } }
        assertFalse(values.any { "4242 4242" in it || "late fee" in it }, values.toString())
        val root = svc.tracing.exporter.spans.last { it.name == "invoke_agent bill-pay-helper" }
        assertEquals("account", root.attributes.asMap().entries.first { it.key.key == "route" }.value)
    }
}

/** The REST endpoint, through HTTP. */
@QuarkusTest
class RestTest {
    @Inject lateinit var svc: HelperService
    @TestHTTPResource("/helper/ask") lateinit var ask: java.net.URL

    @Test
    fun askReturnsTheTurnAsJson() {
        svc.use(null)
        svc.reset(TEST_SEED)
        val body = """{"message": "how much is the late fee"}"""
        val resp = HttpClient.newHttpClient().send(HttpRequest.newBuilder(URI.create(ask.toString()))
            .header("Content-Type", "application/json").POST(HttpRequest.BodyPublishers.ofString(body)).build(), HttpResponse.BodyHandlers.ofString())
        assertEquals(200, resp.statusCode())
        val turn = Fixtures.json.readTree(resp.body())
        assertEquals("policy", turn["route"].asText())
        assertEquals("late-fees.md#1", turn["sources"][0].asText())
    }

    @Test
    fun aSecondApprovalIsAConflict() {
        svc.use(null)
        svc.reset(TEST_SEED)
        val id = svc.helper().handle("Pay my City Power bill in full on its due date").requests.single()
        val url = URI.create(ask.toString().replace("/helper/ask", "/helper/requests/$id/decide"))
        fun tap() = HttpClient.newHttpClient().send(HttpRequest.newBuilder(url).header("Content-Type", "application/json")
            .POST(HttpRequest.BodyPublishers.ofString("""{"approverId": "u-100", "approve": true}""")).build(), HttpResponse.BodyHandlers.ofString())
        val first = tap()
        assertEquals(200, first.statusCode())
        assertTrue(first.body().contains("APPROVED PAY-"), first.body())
        val second = tap()
        assertEquals(409, second.statusCode())
        assertTrue(second.body().contains("no pending request"), second.body())
    }
}

/** The free guardrails. */
class GuardTest {
    @Test
    fun masksCardsThatPassLuhnOnly() {
        assertEquals("card [CARD ending 4242]" to 1, Guard.maskCards("card 4242 4242 4242 4242"))
        assertEquals(0, Guard.maskCards("order 1234-5678-9012-3456").second)
    }

    @Test
    fun citedIdsReadsGroups() = assertEquals(setOf("a.md#1", "b.md#2"), Helper.citedIds("x [a.md#1, b.md#2]."))
}

/** The rollback drill: the same seven checks as helper/drill.py. */
class DrillTest {
    @Test
    fun referenceRecoveryPassesAllSeven() {
        val d = Drill.run()
        assertEquals(7, Drill.checks(d).count { it.second })
        assertEquals(41, d.record!!["recovery_s"])
    }

    @Test
    fun starterPassesOneOfSeven() = assertEquals(1, Drill.checks(Drill.run(Drill.starter)).count { it.second })

    @Test
    fun aGoodReleaseIsPromoted() {
        val d = Drill.run(fault = "none")
        assertEquals(null, d.detectedAt)
        assertEquals(100, d.svc.traffic[Drill.BAD])
    }

    @Test
    fun inventoryCompareAllowsOnlyNamedValues() {
        val before = mapOf("revisions" to mapOf<String, Any>("a" to 100))
        assertEquals(emptyList<String>(), compareInventories(before, mapOf("revisions" to mapOf("a" to 100, "b" to 0)), mapOf("revisions.b" to 0)))
        assertEquals(1, compareInventories(before, mapOf("revisions" to mapOf("a" to 100, "b" to 5)), mapOf("revisions.b" to 0)).size)
    }
}
