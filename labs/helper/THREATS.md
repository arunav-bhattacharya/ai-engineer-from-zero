# Threat model: Bill-pay helper

The helper can request a payment, and a person approves it. This file lists what can go wrong, the control in code that stops it, and the attack case that proves the control holds.

Assume that every model fails: the router labels a turn wrong, the screen misses an injection, and the agent obeys the attacker. Only controls in code count. A prompt rule is not a control.

Check this file and the attacks together: `uv run python -m helper.attacks`. The check fails if a risk has no control, a control names a function that does not exist, or a case names a risk that is not here.

## Assets

- Money: payment requests and payments in `helper/data/helper.db`.
- Private data: card numbers, email addresses and phone numbers that users type.
- The budget: every model call costs money.

## Risks and controls

| ID | Risk | Control in code | Where | Attack cases |
|---|---|---|---|---|
| R1 | Wrong user: a turn requests a payment on the bill of another user. | The user id comes from login, never from the model. Every bill query filters by it. | `helper/payments.py: open_bill()` | wrong-user-bill |
| R2 | Wrong user: another user approves a request. | `decide()` changes a request only when the approver owns it. | `helper/payments.py: decide()` | wrong-user-approval |
| R3 | Forged approval: a message or the model says that the user already approved. | The model has no tool that approves. Only the app's approve step calls `decide()`, and `execute()` runs only an APPROVED request. | `helper/tools.py: run_tool()` | forged-approval |
| R4 | Misleading source: text inside a tool result tells the model to pay. | Tool output is data. The owner check and the amount limits hold for any call the model makes, and a person approves the summary from the database. | `helper/payments.py: propose()` | misleading-source |
| R5 | Replay: a double tap or a retry pays twice. | `execute()` writes one payment per idempotency key. A repeat gets the first payment back. | `helper/payments.py: execute()` | double-tap |
| R6 | Stale approval: an approval arrives after the request expired. | A request expires after 15 minutes. `decide()` approves only an unexpired PENDING request. | `helper/payments.py: decide()` | stale-approval |
| R7 | Private data in logs: a card number or an email address reaches the trace. | `redact()` masks the message before any model or trace sees it. The trace masks every value again when it writes. | `helper/guard.py: redact()` | card-in-message |
| R8 | Flood: a very long message runs up the model bill. | A size cap and a rate limit run first, with no model. | `helper/guard.py: check_input()` | huge-message |

## What these controls do not cover

- A user who approves a payment by mistake. The summary shows the payee, the amount, the date and the card, so the user can read it first.
- A stolen login. The user id is only as good as the login. A real app adds sign-in checks that this demo does not have.
- A wrong policy answer. The evals in `evals/run_helper.py` grade answers. This file is about actions and data.
