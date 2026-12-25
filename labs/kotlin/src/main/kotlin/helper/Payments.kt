package helper

import java.sql.Connection
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.time.format.DateTimeParseException
import java.util.Locale
import java.util.UUID

/** A rule said no. The message says how to fix the call, so the model can recover. */
class Refused(message: String) : RuntimeException(message)

/** The money rules of helper/payments.py, on Postgres. The model can only propose; a person decides; execute() pays once.
 *  Where SQLite takes BEGIN IMMEDIATE, Postgres locks the bill row with SELECT ... FOR UPDATE. */
class Payments(private val db: Db, val now: () -> Double = { System.currentTimeMillis() / 1000.0 }) {
    companion object {
        const val MIN_CENTS = 100
        const val MAX_CENTS = 1_000_000
        const val MAX_DAYS_AHEAD = 60L
        const val APPROVAL_TTL = 15 * 60.0
        private const val HELD = """SELECT COALESCE(SUM(amount_cents), 0) AS held FROM (
            SELECT amount_cents FROM payment_requests
             WHERE bill_id = ? AND (status = 'APPROVED' OR (status = 'PENDING' AND expires_at >= ?))
            UNION ALL
            SELECT amount_cents FROM payments WHERE bill_id = ? AND status IN ('SCHEDULED', 'POSTED')) AS held_rows"""
    }

    fun today(): LocalDate = Instant.ofEpochMilli((now() * 1000).toLong()).atZone(ZoneId.systemDefault()).toLocalDate()

    private fun usd(cents: Number) = "%.2f".format(Locale.US, cents.toInt() / 100.0)

    private fun openBill(c: Connection, billId: String, userId: String): Map<String, Any?> {
        val bill = c.row("SELECT * FROM bills WHERE bill_id = ? AND user_id = ? FOR UPDATE", billId, userId)
            ?: throw Refused("No bill '$billId' for this user. Call billpay_find_bills for valid IDs.")
        if (bill["status"] != "UNPAID") throw Refused("Bill $billId is ${bill["status"]}, so there is nothing to pay.")
        return bill
    }

    private fun held(c: Connection, billId: String) = (c.row(HELD, billId, now(), billId)!!["held"] as Number).toInt()

    fun propose(userId: String, billId: String, amountUsd: Double, payDate: String): Map<String, String> {
        val cents = Math.rint(amountUsd * 100).toInt()        // integer cents from here on; rint rounds half to even, as Python does
        return db.tx { c ->
            val bill = openBill(c, billId, userId)
            val whenDay = try { LocalDate.parse(payDate) } catch (e: DateTimeParseException) {
                throw Refused("pay_date '$payDate' is not a YYYY-MM-DD date.")
            }
            val last = today().plusDays(MAX_DAYS_AHEAD)
            if (whenDay < today() || whenDay > last) throw Refused("pay_date must be from ${today()} to $last.")
            c.update("UPDATE payment_requests SET status = 'EXPIRED' WHERE bill_id = ? AND status = 'PENDING' AND expires_at < ?", billId, now())
            val same = c.row("SELECT request_id FROM payment_requests WHERE user_id = ? AND bill_id = ? AND amount_cents = ? " +
                "AND pay_date = ? AND status = 'PENDING'", userId, billId, cents, whenDay)
            val requestId = if (same != null) same["request_id"] as String else {
                val due = bill["amount_due_cents"] as Int
                val held = held(c, billId)
                val top = minOf(due - held, MAX_CENTS)
                if (top < MIN_CENTS) throw Refused("Nothing is left to pay on $billId: all \$${usd(due)} is already requested or paid.")
                if (cents !in MIN_CENTS..top) throw Refused("amount_usd must be from ${usd(MIN_CENTS)} to ${usd(top)} for this bill " +
                    "(\$${usd(held)} of \$${usd(due)} is already requested or paid).")
                ("PRQ-" + UUID.randomUUID().toString().replace("-", "").take(8).uppercase()).also {
                    c.update("INSERT INTO payment_requests VALUES (?, ?, ?, ?, ?, 'PENDING', ?, NULL)", it, userId, billId, cents,
                        whenDay, now() + APPROVAL_TTL)
                }
            }
            val last4 = c.row("SELECT card_last4 FROM users WHERE user_id = ?", userId)!!["card_last4"]
            mapOf("request_id" to requestId, "status" to "AWAITING_APPROVAL",
                "summary" to "Pay \$${usd(cents)} to ${bill["payee"]} on $whenDay from the card ending $last4")
        }
    }

    /** A person taps Approve or Deny. One UPDATE changes the request only while it is PENDING, unexpired and theirs. */
    fun decide(requestId: String, approverId: String, approve: Boolean): String {
        val status = if (approve) "APPROVED" else "DENIED"
        return db.tx { c ->
            val changed = c.update("UPDATE payment_requests SET status = ?, decided_by = ? WHERE request_id = ? AND user_id = ? " +
                "AND status = 'PENDING' AND expires_at >= ?", status, approverId, requestId, approverId, now())
            if (changed == 1) return@tx status
            val row = c.row("SELECT * FROM payment_requests WHERE request_id = ?", requestId)
            if (row == null || row["status"] != "PENDING") throw Refused("no pending request $requestId")
            if (approverId != row["user_id"]) throw Refused("only the account holder can approve this payment")
            c.update("UPDATE payment_requests SET status = 'EXPIRED' WHERE request_id = ? AND status = 'PENDING'", requestId)
            "EXPIRED"                                          // silence never approves
        }
    }

    /** Nobody answered in time: the request expires. It never approves. */
    fun expire(requestId: String): String = db.tx { c ->
        c.update("UPDATE payment_requests SET status = 'EXPIRED' WHERE request_id = ? AND status = 'PENDING'", requestId)
        c.row("SELECT status FROM payment_requests WHERE request_id = ?", requestId)?.get("status") as String? ?: "MISSING"
    }

    /** Schedule an approved payment once. A retry, a crash or a double click gets the first payment back. */
    fun execute(requestId: String, key: String? = null): Map<String, Any> = db.tx { c ->
        val row = c.row("SELECT * FROM payment_requests WHERE request_id = ? FOR UPDATE", requestId)
        if (row == null || row["status"] !in setOf("APPROVED", "EXECUTED")) throw Refused("request $requestId is not approved")
        val idem = key ?: "${row["bill_id"]}:${row["pay_date"]}"            // one payment per bill per day
        val want = listOf(row["user_id"], row["bill_id"], row["amount_cents"], row["pay_date"])
        fun same(p: Map<String, Any?>) = listOf(p["user_id"], p["bill_id"], p["amount_cents"], p["pay_date"]) == want
        var old = c.row("SELECT * FROM payments WHERE idem_key = ?", idem)
        if (old == null && row["status"] == "EXECUTED") old = c.row("SELECT * FROM payments WHERE request_id = ?", requestId)
        var paymentId = ""
        if (old == null) {
            val bill = openBill(c, row["bill_id"] as String, row["user_id"] as String)
            if (held(c, row["bill_id"] as String) > bill["amount_due_cents"] as Int)
                throw Refused("bill ${row["bill_id"]} now has less due than its approved payments; ask the user again")
            paymentId = "PAY-" + UUID.randomUUID().toString().replace("-", "").take(6).uppercase()
            val wrote = c.update("INSERT INTO payments VALUES (?, ?, ?, ?, ?, ?, 'SCHEDULED', ?) ON CONFLICT (idem_key) DO NOTHING",
                paymentId, requestId, row["user_id"], row["bill_id"], row["amount_cents"], LocalDate.parse(row["pay_date"] as String), idem)
            if (wrote == 0) old = c.row("SELECT * FROM payments WHERE idem_key = ?", idem)
        }
        if (old != null && !same(old)) throw Refused("key $idem already paid a different amount; show both to the user")
        c.update("UPDATE payment_requests SET status = 'EXECUTED' WHERE request_id = ?", requestId)
        if (old != null) mapOf("payment_id" to old["payment_id"]!!, "status" to old["status"]!!, "repeat" to true)
        else mapOf("payment_id" to paymentId, "status" to "SCHEDULED", "repeat" to false)
    }
}

/** The three account tools of helper/tools.py. user_id comes from login, never from the model. */
class Tools(private val db: Db, private val payments: Payments) {
    companion object {
        const val FIND = "billpay_find_bills"
        const val STATUS = "billpay_get_payment_status"
        const val REQUEST = "billpay_request_payment"
        val NAMES = listOf(FIND, STATUS, REQUEST)
    }

    fun findBills(userId: String, payee: String): List<Map<String, Any?>> {
        val rows = db.rows("SELECT * FROM bills WHERE user_id = ? AND payee ILIKE ? ORDER BY due_date DESC LIMIT 5", userId, "%$payee%")
        if (rows.isEmpty()) throw Refused("No bills match payee '$payee'. Try payee '' to list all bills.")
        return rows.map { r -> linkedMapOf("bill_id" to r["bill_id"], "payee" to r["payee"],
            "amount_due_usd" to (r["amount_due_cents"] as Int) / 100.0, "due_date" to r["due_date"], "status" to r["status"]) }
    }

    fun paymentStatus(userId: String, paymentId: String): Map<String, Any?> {
        val r = db.rows("SELECT p.* FROM payments p JOIN bills b USING (bill_id) WHERE p.payment_id = ? AND b.user_id = ?", paymentId, userId)
            .firstOrNull() ?: throw Refused("No payment '$paymentId' for this user. IDs look like PAY-0042.")
        return linkedMapOf("payment_id" to r["payment_id"], "bill_id" to r["bill_id"], "amount_usd" to (r["amount_cents"] as Int) / 100.0,
            "pay_date" to r["pay_date"], "status" to r["status"])
    }

    /** Returns (JSON text, isError), as run_tool does. */
    fun run(name: String, args: Map<String, Any?>, userId: String): Pair<String, Boolean> = try {
        val out: Any = when (name) {
            FIND -> findBills(userId, args["payee"] as String)
            STATUS -> paymentStatus(userId, args["payment_id"] as String)
            REQUEST -> payments.propose(userId, args["bill_id"] as String, (args["amount_usd"] as Number).toDouble(), args["pay_date"] as String)
            else -> return "Unknown tool '$name'. Available: ${NAMES.joinToString(", ")}." to true
        }
        Fixtures.json.writeValueAsString(out) to false
    } catch (e: Refused) {
        "Error: ${e.message}" to true
    }
}
