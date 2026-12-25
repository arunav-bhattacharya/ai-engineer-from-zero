# w08/count_calls.py: how many model calls does the workflow make for each email? (Ollama, free)
import fixed_workflow as wf

calls = 0
real_chat = wf.chat


def counting_chat(*args, **kwargs):
    global calls
    calls += 1
    return real_chat(*args, **kwargs)


wf.chat = counting_chat   # the workflow now calls the counter, which calls the model
for email in ["Please remove the late fee on ACC-1001.", "I never made this charge on ACC-1001!",
              "What are your opening hours?"]:
    calls = 0
    wf.handle(email)
    print(f"{calls} model call(s): {email}")
