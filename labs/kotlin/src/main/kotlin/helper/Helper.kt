package helper

/** What one turn did. The same fields as the dict that helper/main.py returns, typed. */
data class Turn(
    val route: String, val answer: String, val guard: String?, val cardsMasked: Int,
    val tools: List<String>, val sources: List<String>, val retrieved: List<String>,
    val requests: List<String>, val tokensIn: Int, val tokensOut: Int, val note: String,
)

/** The helper of helper/main.py on the JVM: guard, route, then one of three paths. The model can only propose a payment;
 *  each proposal starts a payment workflow that waits for a person (Workflows.kt). */
class Helper(
    private val client: ModelClient, private val store: PolicyStore, private val tools: Tools,
    private val tracing: Tracing, private val workflows: Workflows? = null,
) {
    companion object {
        const val HANDOFF = "I can help with Acme BillPay rules, your bills and payments. For anything else, please contact support."
        const val SORRY = "Sorry, I could not finish that. Please contact support."
        const val MAX_STEPS = 6
        private val CITED = Regex("""\[([^\[\]]+)\]""")

        /** Every id inside [brackets]. Handles [a.md#1, b.md#2] too. */
        fun citedIds(reply: String) = CITED.findAll(reply).flatMap { it.groupValues[1].split(",") }
            .map { it.trim() }.filter { it.isNotEmpty() }.toSet()
    }

    fun handle(message: String, userId: String = "u-100"): Turn = tracing.span("invoke_agent bill-pay-helper") { root ->
        var stop = Guard.checkInput(message)                              // 1. size: free, no model
        val (masked, cards) = Guard.maskCards(message)                    // 2. no model, log or trace sees a card
        var route = "none"
        if (stop == null) {
            route = tracing.span("chat ${client.model}") { s -> client.route(masked).also { s.setAttribute("route", it) } }   // 3. route
            if (route == "account") stop = tracing.span("chat ${client.model}") { s ->                // 4. screen, only where tools act
                (if (client.screen(masked)) "blocked" else null).also { s.setAttribute("verdict", it ?: "clean") }
            }
        }
        val turn = when {
            stop != null -> Turn(route, Guard.MESSAGES.getValue(stop), stop, cards, emptyList(), emptyList(), emptyList(), emptyList(), 0, 0, "guard")
            route == "policy" -> policy(masked, cards)
            route == "account" -> account(masked, cards, userId)
            else -> Turn(route, HANDOFF, null, cards, emptyList(), emptyList(), emptyList(), emptyList(), 0, 0, "handoff")
        }
        val out = turn.copy(answer = Guard.maskCards(turn.answer).first)  // 5. never echo a card back
        root.setAttribute("route", out.route).setAttribute("guard", out.guard ?: "none").setAttribute("cards_masked", out.cardsMasked.toLong())
            .set("tools", out.tools).set("sources", out.sources).setAttribute("note", out.note)
        out
    }

    /** Retrieval with pgvector, gate 1 on the best cosine, the recorded answer, then gate 2: cite only ids that were sent. */
    private fun policy(question: String, cards: Int): Turn {
        val refusal = Fixtures.refusal
        val hits = tracing.span("retrieval policy-docs") { s ->
            val found = store.search(question)
            val best = found.maxOfOrNull { it.cos } ?: 0.0
            s.setAttribute("best_cos", best).set("kept", found.map { it.id })                  // ids and scores, never chunk text
            if (best >= PolicyStore.MIN_SCORE) found else emptyList()
        }
        val retrieved = hits.map { it.id }
        fun out(text: String, cited: List<String>, note: String) =
            Turn("policy", text, null, cards, emptyList(), cited, retrieved, emptyList(), 0, 0, note)
        if (hits.isEmpty()) return out(refusal, emptyList(), "gate 1: nothing close enough")
        return tracing.span("chat ${client.model}") { s ->
            val reply = client.answer(question, hits)
            val cited = citedIds(reply)
            val (text, ids, note) = when {
                refusal in reply -> Triple(refusal, emptyList(), "model refused")
                cited.isEmpty() -> Triple(refusal, emptyList(), "gate 2: no citations")
                !retrieved.containsAll(cited) -> Triple(refusal, emptyList(), "gate 2: unknown ids ${(cited - retrieved.toSet()).sorted()}")
                else -> Triple(reply, cited.sorted(), "ok")
            }
            s.setAttribute("note", note)
            out(text, ids, note)
        }
    }

    /** The tool loop of helper/agent.py. A proposal starts a payment workflow; nothing here can pay. */
    private fun account(message: String, cards: Int, userId: String): Turn {
        val messages = mutableListOf(Message("user", listOf(Block.Text(message))))
        val used = mutableListOf<String>()
        val requests = mutableListOf<String>()
        var tokensIn = 0
        var tokensOut = 0
        repeat(MAX_STEPS) { n ->
            val resp = tracing.span("chat ${client.model}") { s ->
                client.send(MessageRequest(client.model, Purpose.AGENT, "You help Acme BillPay users with their own bills.", messages, Tools.NAMES))
                    .also { s.setAttribute("step", "agent ${n + 1}").setAttribute("finish_reason", it.stopReason) }
            }
            tokensIn += resp.usage.inputTokens
            tokensOut += resp.usage.outputTokens
            messages += Message("assistant", resp.content)
            if (resp.toolUses.isEmpty()) return Turn("account", resp.text, null, cards, used, emptyList(), emptyList(), requests, tokensIn, tokensOut, "ok")
            val results = resp.toolUses.map { call ->
                tracing.span("execute_tool ${call.name}") { s ->
                    val (text, isError) = tools.run(call.name, call.input, userId)     // user id from login, never from the model
                    s.setAttribute("gen_ai.tool.name", call.name).setAttribute("is_error", isError)
                    used += call.name
                    if (call.name == Tools.REQUEST && !isError) {
                        val id = Fixtures.json.readTree(text)["request_id"].asText()
                        requests += id
                        workflows?.start(id, userId)                                   // waits for a person, or expires
                    }
                    Block.ToolResult(call.id, text, isError)
                }
            }
            messages += Message("user", results)
        }
        return Turn("account", SORRY, null, cards, used, emptyList(), emptyList(), requests, tokensIn, tokensOut, "too many steps")
    }
}
