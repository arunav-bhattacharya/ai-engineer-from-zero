# w03/cache_demo.py: call Claude twice with the same long system prompt and compare usage
import anthropic

MODEL = "claude-haiku-5-5"
# A long, stable block. Real apps put policy docs or tool lists here.
# (Repeated lines, only to pass the 512-token minimum for caching.)
POLICY = "\n".join(
    f"Rule {i}: payments scheduled after 8 pm post on the next business day." for i in range(1, 201)
)

client = anthropic.Anthropic()


def ask(question):
    resp = client.messages.create(
        model=MODEL,
        max_tokens=1024,
        system=[
            {"type": "text", "text": "You answer questions about a fake bill-payment app."},
            {"type": "text", "text": POLICY, "cache_control": {"type": "ephemeral"}},  # cache up to here
        ],
        messages=[{"role": "user", "content": question}],  # changing part goes after the breakpoint
    )
    u = resp.usage
    write, read = u.cache_creation_input_tokens or 0, u.cache_read_input_tokens or 0
    print(f"total input={u.input_tokens + write + read}: cache_write={write} "
          f"cache_read={read} uncached={u.input_tokens} | out={u.output_tokens}")


ask("When does a payment scheduled at 9 pm post?")
ask("Can I schedule a payment at 10 pm on a Friday?")  # same prefix: expect a cache read
