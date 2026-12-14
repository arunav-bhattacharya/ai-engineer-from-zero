# The Kotlin path: the same helper on the JVM

The bill-pay helper of `labs/helper/`, written again in Kotlin, and checked against the Python path on the same
recorded replies. Model training stays in Python; this path covers the service around the model.

| Part | File | Python twin |
|---|---|---|
| Typed model client, recorded replies (no key, no network) | `src/main/kotlin/helper/Model.kt` | `evals/replay.py`, `helper/agent.py` |
| Guard: size checks, Luhn card mask | `Guard.kt` | `helper/guard.py` |
| Money rules: propose, decide, execute once | `Payments.kt` | `helper/payments.py`, `helper/tools.py` |
| Retrieval in Postgres with pgvector, gate 1 and gate 2 | `PolicyStore.kt`, `Helper.kt` | `rag/grounded.py`, `helper/policy.py` |
| The turn: guard, route, three paths | `Helper.kt` | `helper/main.py` |
| Approval and payment as a Temporal workflow | `Workflows.kt` | `helper/main.py` `approve_step` |
| OpenTelemetry spans, kept in memory | `Tracing.kt` | `helper/trace.py` |
| Graded checks | `Grader.kt` | `evals/run_helper.py` `grade` |
| Rollback drill, seven checks | `Drill.kt` | `helper/release.py`, `helper/drill.py`, `helper/rollback.py` |
| Quarkus service and REST endpoint | `HelperService.kt` | `helper/api.py` |

The Kotlin path reads the Python path's files in place: `evals/helper_tasks.jsonl`, `evals/recorded/helper_replies.json`
and the refusal sentence in `rag/grounded.py`. Nothing is copied.

## Run it

Needs JDK 25, Gradle 9.8 (no wrapper) and Docker (Quarkus starts `pgvector/pgvector:pg18`, the image of `labs/compose.yaml`).

```bash
cd labs/kotlin
gradle test
```

The tests: all 23 recorded tasks with the graded checks, the money rules, the workflow (approve, deny, another user,
silence) on Temporal's in-memory test server, spans, the REST endpoint, the guard and the drill: 43 tests, one of them
skipped (`ParityRunTest` runs only inside the parity check). Gradle prints one line for each test class, then the total.

To run the service by hand (Dev Services starts the database; no workflow runs, so decide calls the rules directly):

```bash
gradle quarkusDev -Dhelper.seed=src/test/resources/seed.json
curl -s localhost:8080/helper/ask -H 'Content-Type: application/json' -d '{"message": "how much is the late fee"}'
```

Then compare both paths, each from a clean copy (start `temporal server start-dev` first to use the real dev server):

```bash
cd labs
uv run python kotlin/parity.py
```

## Results

```
23/23 tasks the same; drills 3/3; Kotlin JUnit 43 tests, 0 failed; workflows on 127.0.0.1:7233
```

For every task, parity compares the source ids, the decision, the database effects after the turn and after the person
approves, and every graded check. The answer's wording may differ: the guard blocks give a different sentence.
`parity_results.json` holds the last run.

## Limits

- The recordings hold no vectors, and no embedding model runs offline. `PolicyStore.kt` uses a word hasher as a
  stand-in, which only has to keep the cited passage in the top 4 of 8 passages. With a real model, store its vectors.
- The router and the injection screen are model calls, so their answers come from the recordings on both paths.
- No live transport: a real client sends the same `MessageRequest` over HTTP, with a key from the environment.
- The drill runs on a fixed clock in memory, as the Python drill does. It does not touch a real host.
