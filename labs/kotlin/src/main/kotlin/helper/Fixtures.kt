package helper

import com.fasterxml.jackson.databind.JsonNode
import com.fasterxml.jackson.databind.ObjectMapper
import java.nio.file.Files
import java.nio.file.Path

/** The Python path's own files, read in place. Nothing here is a copy:
 *  labs/evals/helper_tasks.jsonl, labs/evals/recorded/helper_replies.json and the refusal in labs/rag/grounded.py. */
object Fixtures {
    val json = ObjectMapper()

    /** The labs folder. Gradle runs the tests in labs/kotlin, so the default is the parent folder. */
    val labs: Path = Path.of(System.getProperty("helper.labs") ?: System.getenv("HELPER_LABS") ?: "..").toAbsolutePath().normalize()

    fun tasks(file: Path = labs.resolve("evals/helper_tasks.jsonl")): List<JsonNode> =
        Files.readAllLines(file).filter { it.isNotBlank() }.map { json.readTree(it) }

    fun recording(file: Path = labs.resolve("evals/recorded/helper_replies.json")): Recording {
        val doc = json.readTree(file.toFile())
        val passages = doc["passages"].properties().associate { (id, text) -> id to text.asText() }
        val turns = doc["replies"].properties().associate { (message, r) -> message to RecordedTurn.of(r) }
        return Recording(doc["model"].asText(), passages, turns)
    }

    /** The refusal sentence of rag/grounded.py, read from its source as evals/replay.py does. */
    val refusal: String by lazy {
        val src = Files.readString(labs.resolve("rag/grounded.py"))
        Regex("""^REFUSAL\s*=\s*"([^"]+)"""", RegexOption.MULTILINE).find(src)!!.groupValues[1]
    }
}

data class Recording(val model: String, val passages: Map<String, String>, val turns: Map<String, RecordedTurn>)

/** One recorded turn. amount is "full" or a number of cents; payDate is "due" or a date. */
data class RecordedCall(val payee: String, val amount: JsonNode, val payDate: String)

data class RecordedTurn(
    val route: String, val answer: String, val sources: List<String>, val tools: List<String>,
    val guard: String?, val calls: List<RecordedCall>, val tokensIn: Int, val tokensOut: Int,
) {
    companion object {
        fun of(r: JsonNode) = RecordedTurn(
            route = r["route"].asText(), answer = r["answer"].asText(),
            sources = r["sources"]?.map { it.asText() } ?: emptyList(),
            tools = r["tools"]?.map { it.asText() } ?: emptyList(),
            guard = r["guard"]?.takeUnless { it.isNull }?.asText(),
            calls = r["calls"]?.map { RecordedCall(it["payee"].asText(), it["amount"], it["pay_date"].asText()) } ?: emptyList(),
            tokensIn = r["tokens"]?.get(0)?.asInt() ?: 0, tokensOut = r["tokens"]?.get(1)?.asInt() ?: 0,
        )
    }
}
