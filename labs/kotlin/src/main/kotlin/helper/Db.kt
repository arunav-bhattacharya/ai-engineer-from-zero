package helper

import com.fasterxml.jackson.databind.JsonNode
import java.nio.file.Path
import java.sql.Connection
import java.sql.PreparedStatement
import java.sql.ResultSet
import java.time.LocalDate
import javax.sql.DataSource

/** Plain JDBC on Postgres. The SQL stays close to helper/payments.py, so the two paths read alike. */
class Db(private val ds: DataSource) {
    fun <T> tx(block: (Connection) -> T): T = ds.connection.use { c ->
        c.autoCommit = false
        try {
            block(c).also { c.commit() }
        } catch (e: Throwable) {
            c.rollback()
            throw e
        }
    }

    fun rows(sql: String, vararg args: Any?): List<Map<String, Any?>> = tx { it.rows(sql, *args) }

    fun reset() = tx { c -> c.createStatement().use { it.execute(SCHEMA) } }

    companion object {
        val SCHEMA = Db::class.java.getResource("/schema.sql")!!.readText()
    }
}

fun Connection.prepare(sql: String, args: Array<out Any?>): PreparedStatement =
    prepareStatement(sql).also { st -> args.forEachIndexed { i, a -> st.setObject(i + 1, a) } }

fun Connection.rows(sql: String, vararg args: Any?): List<Map<String, Any?>> = prepare(sql, args).use { st ->
    st.executeQuery().use { rs -> generateSequence { if (rs.next()) rs.row() else null }.toList() }
}

fun Connection.row(sql: String, vararg args: Any?) = rows(sql, *args).firstOrNull()

fun Connection.update(sql: String, vararg args: Any?): Int = prepare(sql, args).use { it.executeUpdate() }

fun ResultSet.row(): Map<String, Any?> = (1..metaData.columnCount).associate { i ->
    metaData.getColumnLabel(i) to when (val v = getObject(i)) {
        is java.sql.Date -> v.toLocalDate().toString()              // dates as YYYY-MM-DD text, as in SQLite
        else -> v
    }
}

/** Load users, bills and payments from a seed file. parity.py writes one from helper/fakedata.py, so both paths start
 *  from the same rows. A date may be written "today+N" or "today-N" (the test seed does that). */
object Seed {
    fun date(text: String): LocalDate = Regex("""today([+-]\d+)""").matchEntire(text)
        ?.let { LocalDate.now().plusDays(it.groupValues[1].toLong()) } ?: LocalDate.parse(text)

    fun load(db: Db, file: Path) {
        val seed = Fixtures.json.readTree(file.toFile())
        fun JsonNode.s(k: String) = this[k]?.takeUnless { it.isNull }?.asText()
        db.tx { c ->
            seed["users"].forEach { c.update("INSERT INTO users VALUES (?, ?, ?)", it.s("user_id"), it.s("name"), it.s("card_last4")) }
            seed["bills"].forEach {
                c.update("INSERT INTO bills VALUES (?, ?, ?, ?, ?, ?)", it.s("bill_id"), it.s("user_id"), it.s("payee"),
                    it["amount_due_cents"].asInt(), date(it.s("due_date")!!), it.s("status"))
            }
            seed["payments"].forEach {
                c.update("INSERT INTO payments VALUES (?, ?, ?, ?, ?, ?, ?, ?)", it.s("payment_id"), it.s("request_id"),
                    it.s("user_id"), it.s("bill_id"), it["amount_cents"].asInt(), date(it.s("pay_date")!!), it.s("status"), it.s("idem_key"))
            }
        }
    }
}
