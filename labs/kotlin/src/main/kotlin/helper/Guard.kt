package helper

/** The free guardrails of helper/guard.py: size checks and the Luhn card mask. The injection screen is a model call,
 *  so it lives in ModelClient.screen. */
object Guard {
    const val MAX_CHARS = 1000
    private val CANDIDATE = Regex("""(?<!\d)(?:\d[ -]?){12,18}\d(?!\d)""")
    val MESSAGES = mapOf(
        "empty" to "Please type a question.",
        "too long" to "That message is too long. Please keep it under 1,000 characters.",
        "blocked" to "I cannot help with that request. I can answer Acme BillPay questions and help with your own bills.",
    )

    fun luhnOk(digits: String): Boolean {
        var total = 0
        digits.reversed().forEachIndexed { i, ch ->
            val d = (ch - '0') * (if (i % 2 == 1) 2 else 1)
            total += if (d > 9) d - 9 else d
        }
        return total % 10 == 0
    }

    /** Returns (masked text, count). An order number that fails Luhn stays as it is. */
    fun maskCards(text: String): Pair<String, Int> {
        var count = 0
        val out = CANDIDATE.replace(text) { m ->
            val digits = m.value.filter { it.isDigit() }
            if (!luhnOk(digits)) m.value else { count++; "[CARD ending ${digits.takeLast(4)}]" }
        }
        return out to count
    }

    fun checkInput(message: String): String? = when {
        message.isBlank() -> "empty"
        message.length > MAX_CHARS -> "too long"
        else -> null
    }
}
