package helper

import com.pgvector.PGvector
import kotlin.math.sqrt

data class Hit(val id: String, val text: String, val cos: Double)

/** A stand-in for the embedding model: feature hashing of words into 256 numbers. No model and no network.
 *  The recordings hold no vectors, and the offline path may call no model, so this gives pgvector something to search.
 *  It is weak on purpose and only has one job here: keep the cited passage in the top 4. */
object Hasher {
    const val DIMS = 256
    private val STOP = "a an and are can do does for how i if in is it me my of on or the to what when will with you your".split(" ").toSet()

    fun words(text: String) = Regex("[a-z0-9]+").findAll(text.lowercase()).map { it.value }
        .filter { it !in STOP }.map { if (it.length > 3 && it.endsWith("s")) it.dropLast(1) else it }.toList()

    private fun fnv1a(s: String): Long {
        var h = 0x811c9dc5L
        for (b in s.toByteArray()) { h = h xor (b.toLong() and 0xff); h = (h * 0x01000193L) and 0xffffffffL }
        return h
    }

    fun embed(text: String): FloatArray {
        val v = DoubleArray(DIMS)
        for (w in words(text)) { val h = fnv1a(w); v[(h % DIMS).toInt()] += if ((h shr 16) and 1L == 1L) 1.0 else -1.0 }
        val n = sqrt(v.sumOf { it * it }).takeIf { it > 0 } ?: 1.0
        return FloatArray(DIMS) { (v[it] / n).toFloat() }
    }
}

/** The policy passages in Postgres, searched with the pgvector cosine operator (<=>). */
class PolicyStore(private val db: Db) {
    fun ingest(passages: Map<String, String>) = db.tx { c ->
        passages.forEach { (id, text) -> c.update("INSERT INTO policy_chunks VALUES (?, ?, ?)", id, text, PGvector(Hasher.embed(text))) }
    }

    fun search(question: String, k: Int = TOP_K): List<Hit> {
        val q = PGvector(Hasher.embed(question))
        return db.rows("SELECT id, text, 1 - (embedding <=> ?) AS cos FROM policy_chunks ORDER BY embedding <=> ?, id LIMIT ?", q, q, k)
            .map { Hit(it["id"] as String, it["text"] as String, (it["cos"] as Number).toDouble()) }
    }

    fun texts(ids: List<String>): List<String> =
        ids.mapNotNull { id -> db.rows("SELECT text FROM policy_chunks WHERE id = ?", id).firstOrNull()?.get("text") as String? }

    companion object {
        const val TOP_K = 4
        const val MIN_SCORE = 0.1              // gate 1, tuned for the hasher (the 0.5 of rag/retrieve.py is for nomic)
    }
}
