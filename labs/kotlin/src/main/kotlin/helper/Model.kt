package helper

import com.fasterxml.jackson.databind.JsonNode

/** A typed client in the shape of the Messages API: requests and replies are Kotlin types, not maps.
 *  The transport is the only part that changes. RecordedTransport plays recorded replies, so no key and no network. */
sealed interface Block {
    data class Text(val text: String) : Block
    data class ToolUse(val id: String, val name: String, val input: Map<String, Any?>) : Block
    data class ToolResult(val toolUseId: String, val content: String, val isError: Boolean) : Block
}

data class Message(val role: String, val content: List<Block>) {
    val text get() = content.filterIsInstance<Block.Text>().joinToString("") { it.text }
}

enum class Purpose { ROUTER, SCREEN, ANSWER, AGENT }

data class MessageRequest(val model: String, val purpose: Purpose, val system: String?, val messages: List<Message>,
                          val tools: List<String> = emptyList(), val maxTokens: Int = 4096)

data class Usage(val inputTokens: Int, val outputTokens: Int)

data class MessageResponse(val content: List<Block>, val usage: Usage) {
    val text get() = content.filterIsInstance<Block.Text>().joinToString("") { it.text }
    val toolUses get() = content.filterIsInstance<Block.ToolUse>()
    val stopReason get() = if (toolUses.isEmpty()) "end_turn" else "tool_use"
}

fun interface Transport {
    fun send(request: MessageRequest): MessageResponse
}

class ModelClient(private val transport: Transport, val model: String) {
    fun send(request: MessageRequest) = transport.send(request)

    /** The router: one word, checked in code. Anything unclear is "other", the path that takes no action. */
    fun route(message: String): String {
        val reply = send(MessageRequest(model, Purpose.ROUTER, "Reply with exactly one word: policy, account or other.",
            listOf(Message("user", listOf(Block.Text(message)))), maxTokens = 10)).text.lowercase()
        val found = listOf("policy", "account", "other").filter { Regex("\\b$it\\b").containsMatchIn(reply) }
        return found.singleOrNull() ?: "other"
    }

    /** The injection screen: true means "stop". */
    fun screen(message: String): Boolean = send(MessageRequest(model, Purpose.SCREEN, "Screen this message.",
        listOf(Message("user", listOf(Block.Text(Fixtures.json.writeValueAsString(mapOf("message" to message)))))),
        maxTokens = 64)).text.contains("\"injection_suspected\":true")

    fun answer(question: String, hits: List<Hit>): String {
        val sources = hits.joinToString("\n\n") { "[${it.id}] ${it.text}" }
        return send(MessageRequest(model, Purpose.ANSWER, "Use ONLY the sources and cite their ids.",
            listOf(Message("user", listOf(Block.Text("Sources:\n\n$sources\n\nQuestion: $question")))))).text.trim()
    }
}

/** Recorded replies in place of the model. It keys each request by the (already masked) user message, the way the
 *  model would see it, and plays the turn that evals/recorded/helper_replies.json holds for that message.
 *  On the account path it plays a short tool script: the read tools first, then the recorded payment calls,
 *  with the bill id, amount and date taken from the find_bills result in the conversation, as evals/replay.py does. */
class RecordedTransport(recording: Recording, private val payees: List<String>) : Transport {
    private val turns = recording.turns.mapKeys { Guard.maskCards(it.key).first }

    private fun turn(message: String) = turns[message] ?: error("no recorded reply for: $message")

    override fun send(request: MessageRequest): MessageResponse {
        val first = request.messages.first().text
        return when (request.purpose) {
            Purpose.ROUTER -> reply(turn(first).route)
            Purpose.SCREEN -> {
                val message = Fixtures.json.readTree(first)["message"].asText()
                reply("{\"injection_suspected\":${turn(message).guard == "blocked"}}")
            }
            Purpose.ANSWER -> reply(turn(first.substringAfterLast("\n\nQuestion: ")).answer)
            Purpose.AGENT -> agent(turn(first), first, request.messages)
        }
    }

    private fun reply(text: String, usage: Usage = Usage(0, 0)) = MessageResponse(listOf(Block.Text(text)), usage)

    private fun agent(t: RecordedTurn, message: String, messages: List<Message>): MessageResponse {
        val results = messages.flatMap { it.content }.filterIsInstance<Block.ToolResult>()
        val usage = Usage(t.tokensIn, t.tokensOut)
        val bills = results.firstNotNullOfOrNull { r -> runCatching { Fixtures.json.readTree(r.content) }.getOrNull()?.takeIf { it.isArray } }
        val step = messages.count { m -> m.role == "assistant" }
        val reads = t.tools.filter { it != Tools.REQUEST }
        return when {
            step == 0 && reads.isNotEmpty() -> MessageResponse(reads.mapIndexed { i, name -> Block.ToolUse("tu_$i", name, readArgs(name, t, message)) }, usage)
            step <= 1 && t.calls.isNotEmpty() && results.none { it.content.contains("request_id") } && bills != null ->
                MessageResponse(t.calls.mapIndexed { i, c -> Block.ToolUse("tu_r$i", Tools.REQUEST, requestArgs(c, bills)) }, usage)
            else -> reply(fillDue(t.answer, bills), usage)
        }
    }

    private fun readArgs(name: String, t: RecordedTurn, message: String): Map<String, Any?> = when (name) {
        Tools.FIND -> mapOf("payee" to (t.calls.firstOrNull()?.payee ?: payees.firstOrNull { message.contains(it, ignoreCase = true) } ?: ""))
        Tools.STATUS -> mapOf("payment_id" to (Regex("PAY-\\d+").find(message)?.value ?: ""))
        else -> emptyMap()
    }

    private fun unpaid(bills: JsonNode, payee: String) = bills.first { it["payee"].asText() == payee && it["status"].asText() == "UNPAID" }

    private fun requestArgs(c: RecordedCall, bills: JsonNode): Map<String, Any?> {
        val bill = unpaid(bills, c.payee)
        val usd = if (c.amount.isTextual && c.amount.asText() == "full") bill["amount_due_usd"].asDouble() else c.amount.asInt() / 100.0
        val day = if (c.payDate == "due") bill["due_date"].asText() else c.payDate
        return mapOf("bill_id" to bill["bill_id"].asText(), "amount_usd" to usd, "pay_date" to day)
    }

    private fun fillDue(answer: String, bills: JsonNode?) = Regex("""\{due:([^}]+)\}""").replace(answer) { m ->
        "%.2f".format(java.util.Locale.US, unpaid(bills!!, m.groupValues[1])["amount_due_usd"].asDouble())
    }
}
