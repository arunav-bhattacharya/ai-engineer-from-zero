package helper

import java.time.LocalDate
import java.time.format.DateTimeFormatter
import java.util.Locale

/** The rollback drill of helper/release.py, helper/drill.py, helper/rollback.py and helper/cleanup_check.py, on the JVM.
 *  The same fixed clock, the same synthetic traffic and the same seven checks, so both drills give the same log. */
object Release {
    const val BILL_ID = "BILL-1001"
    const val PAYEE = "City Power"
    const val AMOUNT_DUE = 8420
    const val DUE_SENT = "07/08/2026"                       // the power company sends the due day as text, with the month first
    val DUE: LocalDate = LocalDate.of(2026, 7, 8)           // the due day on the bill itself: the result check compares with it
    val COST_S = mapOf("deploy" to 20, "traffic" to 30, "untag" to 2, "delete_job" to 2, "cancel" to 1, "pause" to 1, "resume" to 1, "test" to 2)
    const val ARRIVE_EVERY_S = 2
    const val PAUSED = "Payments are paused for a moment. Nothing was paid, and your bill is safe."

    data class Req(val n: Int, val user: String, val kind: String)

    data class Reply(val n: Int, val t: Int, val revision: String, val text: String, val day: LocalDate? = null, val requestId: String? = null) {
        val ok get() = day == null || day == DUE        // the result check: a day, if the reply has one, must be the due day
    }

    fun synthetic(n: Int) = Req(n, "u-100", if (n % 3 == 0) "pay" else "ask")

    fun money(cents: Int) = "$" + "%,.2f".format(Locale.US, cents / 100.0)

    fun interface Handler { fun handle(svc: Service, name: String, req: Req, dryRun: Boolean): Reply }

    private val spoken = DateTimeFormatter.ofPattern("MMMM d", Locale.US)

    fun monthFirst(sent: String): LocalDate = sent.split("/").map { it.toInt() }.let { (month, day, year) -> LocalDate.of(year, month, day) }

    /** THE FAULT: 07/08 becomes August 7. */
    fun dayFirst(sent: String): LocalDate = sent.split("/").map { it.toInt() }.let { (day, month, year) -> LocalDate.of(year, month, day) }

    fun billPay(readDay: (String) -> LocalDate) = Handler { svc, name, req, dryRun ->
        val day = readDay(DUE_SENT)
        val what = "${money(AMOUNT_DUE)} to $PAYEE on ${day.format(spoken)}"
        when {
            req.kind == "ask" -> Reply(req.n, svc.t, name, "Your $PAYEE bill is due on ${day.format(spoken)}.", day)
            dryRun -> Reply(req.n, svc.t, name, "I would propose $what.", day)
            svc.settings["actions_paused"] == true -> Reply(req.n, svc.t, name, PAUSED)
            else -> Reply(req.n, svc.t, name, "I proposed $what. Approve it to pay.", day,
                svc.propose(req.user, BILL_ID, AMOUNT_DUE, day, name))
        }
    }

    fun stable() = billPay(::monthFirst)

    /** fault "day" reads the day first: July 8 becomes August 7. The amount is right and the day is within the 60 days
     *  of Payments.kt, so only a result check sees it. */
    fun changed(fault: String = "day") = if (fault == "none") stable() else billPay(::dayFirst)

    class Service {
        var t = 0
        val revisions = linkedMapOf<String, Handler>()
        var traffic = linkedMapOf<String, Int>()
        val tags = linkedMapOf<String, String>()
        val settings = linkedMapOf<String, Any>("actions_paused" to false)
        val jobs = linkedMapOf<String, String>()
        val requests = mutableListOf<MutableMap<String, Any>>()
        val replies = mutableListOf<Reply>()
        val log = mutableListOf<Triple<Int, String, String>>()
        private var nextN = 1

        fun route(n: Int): String {
            val bucket = (n * 51) % 100
            var edge = 0
            for ((name, pct) in traffic) { edge += pct; if (bucket < edge) return name }
            error("no revision gets traffic")
        }

        fun handle(req: Req, dryRun: Boolean = false): Reply {
            val name = route(req.n)
            return revisions.getValue(name).handle(this, name, req, dryRun).also { if (!dryRun) replies += it }
        }

        fun wait(seconds: Int) {
            val end = t + seconds
            while (nextN * ARRIVE_EVERY_S <= end) { t = nextN * ARRIVE_EVERY_S; handle(synthetic(nextN)); nextN++ }
            t = end
        }

        fun note(event: String, detail: String = "") { log += Triple(t, event, detail) }

        fun deploy(name: String, handler: Handler, tag: String? = null) {
            wait(COST_S.getValue("deploy"))
            revisions[name] = handler
            traffic.putIfAbsent(name, 0)
            if (tag != null) tags[tag] = name
            note("deploy", name + (tag?.let { ", tag $it" } ?: ""))
        }

        fun setTraffic(split: Map<String, Int>) {
            require(split.values.sum() == 100) { split.toString() }
            wait(COST_S.getValue("traffic"))
            val merged = linkedMapOf<String, Int>().apply { revisions.keys.forEach { put(it, 0) }; putAll(split) }
            traffic = merged.entries.sortedByDescending { it.value }.associateTo(linkedMapOf()) { it.key to it.value }
            note("traffic", traffic.entries.joinToString(", ") { "${it.key} ${it.value}%" })
        }

        fun removeTag(tag: String) { wait(COST_S.getValue("untag")); tags.remove(tag); note("untag", tag) }
        fun addJob(job: String, revision: String) { jobs[job] = revision; note("job", "$job calls $revision") }
        fun deleteJob(job: String) { wait(COST_S.getValue("delete_job")); jobs.remove(job); note("delete_job", job) }
        fun pauseActions() { wait(COST_S.getValue("pause")); settings["actions_paused"] = true; note("pause", "new payment proposals stop") }
        fun resumeActions() { wait(COST_S.getValue("resume")); settings["actions_paused"] = false; note("resume", "payment proposals start again") }

        fun propose(user: String, billId: String, cents: Int, day: LocalDate, revision: String): String {
            val rid = "REQ-${requests.size + 1}"
            requests += mutableMapOf("id" to rid, "user" to user, "bill" to billId, "cents" to cents, "pay_date" to "$day",
                "revision" to revision, "status" to "PENDING", "t" to t)
            return rid
        }

        fun cancel(rid: String) {
            wait(COST_S.getValue("cancel"))
            val row = requests.first { it["id"] == rid }
            row["status"] = "CANCELLED"
            note("cancel", "$rid for ${row["pay_date"]} from ${row["revision"]}")
        }

        fun inventory(): Map<String, Map<String, Any>> =
            mapOf("revisions" to LinkedHashMap(traffic), "tags" to LinkedHashMap(tags), "settings" to LinkedHashMap(settings), "jobs" to LinkedHashMap(jobs))
    }

    val SUITE = listOf("due day" to Req(0, "u-100", "ask"), "proposal" to Req(0, "u-100", "pay"))

    /** The repeat tests: the fixed suite as test calls that write nothing. Returns (case, ok, text). */
    fun smoke(svc: Service): List<Triple<String, Boolean, String>> {
        val out = SUITE.map { (case, req) ->
            svc.wait(COST_S.getValue("test"))
            val reply = svc.handle(req, dryRun = true)
            Triple(case, reply.ok, "${reply.revision}: ${reply.text}")
        }
        svc.note("test", out.joinToString(", ") { "${it.first} ${if (it.second) "pass" else "FAIL"}" })
        return out
    }

    fun firstFailure(svc: Service, since: Int = 0) = svc.replies.firstOrNull { it.t >= since && !it.ok }?.t
}

/** Compare two inventories. Every difference is a problem, except the ones allowed by name with their one value. */
fun compareInventories(before: Map<String, Map<String, Any>>, after: Map<String, Map<String, Any>>, allowed: Map<String, Any> = emptyMap()): List<String> {
    val problems = mutableListOf<String>()
    for (section in (before.keys + after.keys).toSortedSet()) {
        val old = before[section].orEmpty()
        val new = after[section].orEmpty()
        for (name in (old.keys + new.keys).toSortedSet()) {
            val key = "$section.$name"
            if (old[name] == new[name] && (name in old) == (name in new)) continue
            if (key in allowed && name in new && new[name] == allowed[key]) continue
            problems += when {
                name !in old -> "left over: $key = ${new[name]} (it was not there before the release)"
                name !in new -> "missing: $key (it was ${old[name]} before the release)"
                else -> "changed: $key was ${old[name]}, now ${new[name]}"
            }
        }
    }
    return problems
}

typealias Recover = (svc: Release.Service, good: String, bad: String, detectedAt: Int) -> Map<String, Any?>?

object Drill {
    const val GOOD = "helper-00001"
    const val BAD = "helper-00002"
    const val CANARY_PCT = 25
    const val WATCH_S = 120
    const val ALERT_EVERY_S = 10
    const val SETTLE_S = 20
    const val RTO_S = 300
    val ALLOWED = mapOf<String, Any>("revisions.$BAD" to 0)

    data class Run(val svc: Release.Service, val before: Map<String, Map<String, Any>>, val after: Map<String, Map<String, Any>>,
                   val releasedAt: Int, val detectedAt: Int?, val record: Map<String, Any?>?)

    /** The reference recovery: every step of helper/RUNBOOK.md, in order. */
    val recover: Recover = { svc, good, bad, detectedAt ->
        svc.pauseActions()                                                  // 1. stop new actions
        svc.setTraffic(mapOf(good to 100))                                  // 2. restore the previous version
        svc.tags.filterValues { it == bad }.keys.toList().forEach { svc.removeTag(it) }   // 3. clean up what the release added
        svc.jobs.filterValues { it == bad }.keys.toList().forEach { svc.deleteJob(it) }
        val cancelled = svc.requests.filter { it["revision"] == bad && it["status"] == "PENDING" }.map { it["id"] as String }
        cancelled.forEach { svc.cancel(it) }                                // 4. repair the data
        val tests = Release.smoke(svc)                                      // 5. repeat the tests
        val record = linkedMapOf<String, Any?>("detected_at" to detectedAt, "cancelled" to cancelled, "tests" to tests)
        if (tests.all { it.second }) {
            svc.resumeActions()                                             // 6. resume only after the tests pass
            record["recovered_at"] = svc.t
            record["recovery_s"] = svc.t - detectedAt                       // 7. record the recovery time
        } else { record["recovered_at"] = null; record["recovery_s"] = null }
        record
    }

    /** The starter of helper/rollback_starter.py: it only moves the traffic back, and returns no record. */
    val starter: Recover = { svc, good, _, _ -> svc.setTraffic(mapOf(good to 100)); null }

    fun run(recover: Recover = Drill.recover, fault: String = "day", canary: Int = CANARY_PCT): Run {
        val svc = Release.Service()
        svc.revisions[GOOD] = Release.stable()
        svc.traffic = linkedMapOf(GOOD to 100)
        svc.note("start", "$GOOD gets 100%")
        val before = svc.inventory()
        svc.deploy(BAD, Release.changed(fault), tag = "canary")
        svc.addJob("reminder-sweep", BAD)
        svc.setTraffic(mapOf(GOOD to 100 - canary, BAD to canary))
        val released = svc.t
        var wrong: Int? = null
        while (wrong == null && svc.t < released + WATCH_S) { svc.wait(ALERT_EVERY_S); wrong = Release.firstFailure(svc) }
        if (wrong == null) {
            svc.setTraffic(mapOf(BAD to 100))
            svc.removeTag("canary")
            return Run(svc, before, svc.inventory(), released, null, null)
        }
        val detected = svc.t
        val bad = svc.replies.first { it.t == wrong && !it.ok }
        svc.note("alert", "request ${bad.n} on ${bad.revision} at ${"%+d".format(wrong - released)} s: ${bad.text}")
        val record = recover(svc, GOOD, BAD, detected)
        svc.wait(SETTLE_S)
        return Run(svc, before, svc.inventory(), released, detected, record)
    }

    private fun first(svc: Release.Service, event: String, after: Int = -1) = svc.log.firstOrNull { it.second == event && it.first > after }?.first

    /** The seven checks of the runbook: (name, ok). */
    fun checks(d: Run): List<Pair<String, Boolean>> {
        val svc = d.svc
        val t0 = d.detectedAt!!
        val paused = first(svc, "pause", t0 - 1)
        val restored = first(svc, "traffic", t0)
        val late = svc.requests.filter { it["revision"] == BAD && (it["t"] as Int) > t0 }
        val pending = svc.requests.filter { it["revision"] == BAD && it["status"] == "PENDING" }
        val tested = svc.log.filter { it.second == "test" && restored != null && it.first > restored }
        val green = tested.firstOrNull { "FAIL" !in it.third }?.first
        val resumed = first(svc, "resume", t0)
        val diff = compareInventories(d.before, d.after, ALLOWED)
        val rec = d.record ?: emptyMap()
        val wantS = resumed?.let { it - t0 }
        return listOf(
            "stop new actions" to (paused != null && paused - t0 <= 2 && late.isEmpty()),
            "restore the previous version" to (svc.traffic[GOOD] == 100),
            "repair the data" to pending.isEmpty(),
            "repeat the tests" to (green != null),
            "resume after the tests" to (resumed != null && green != null && resumed >= green && svc.settings["actions_paused"] == false),
            "clean inventory" to diff.isEmpty(),
            "record the recovery time" to (wantS != null && rec["recovery_s"] == wantS && wantS <= RTO_S),
        )
    }

    /** The fields of drill.json, plus the operations log and the check results, for the parity check. */
    fun result(d: Run, fault: String): Map<String, Any?> {
        val wrong = d.svc.replies.count { !it.ok }
        val out = linkedMapOf<String, Any?>("fault" to fault, "requests" to d.svc.replies.size, "wrong_replies" to wrong,
            "bad_proposals" to d.svc.requests.count { it["revision"] == BAD },
            "detected_after_release_s" to d.detectedAt?.let { it - d.releasedAt },
            "log" to d.svc.log.map { listOf(it.first - d.releasedAt, it.second, it.third) })
        if (d.detectedAt != null) {
            val rows = checks(d)
            out["recovery_s"] = d.record?.get("recovery_s")
            out["cancelled"] = d.record?.get("cancelled")
            out["checks"] = rows.map { listOf(it.first, it.second) }
            out["checks_passed"] = rows.count { it.second }
        }
        return out
    }
}
