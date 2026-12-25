# w10/otel_trace.py: the same idea with the real OpenTelemetry SDK. Sends spans to Phoenix on your Mac.
# Needs: make up (Phoenix at http://localhost:6006) and
#        uv add opentelemetry-sdk opentelemetry-exporter-otlp-proto-http
# Run:   uv run python w10/otel_trace.py          (CONSOLE=1 prints spans; LANGFUSE_HOST=... sends to Langfuse)
import base64
import os

from openai import OpenAI
from opentelemetry import trace
from opentelemetry.exporter.otlp.proto.http.trace_exporter import OTLPSpanExporter
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import BatchSpanProcessor, ConsoleSpanExporter, SimpleSpanProcessor

import llm

MODEL = "qwen3.5:4b"
PHOENIX = "http://localhost:6006/v1/traces"     # the Phoenix container from compose.yaml (OTLP over HTTP)
LANGFUSE_HOST = os.getenv("LANGFUSE_HOST")      # your Langfuse Cloud URL, if you want spans there instead

# Phoenix files spans under the project named in this resource attribute.
provider = TracerProvider(resource=Resource.create({"service.name": "billpay-bot",
                                                    "openinference.project.name": "billpay-bot"}))
if os.getenv("CONSOLE") == "1":
    provider.add_span_processor(SimpleSpanProcessor(ConsoleSpanExporter()))
elif LANGFUSE_HOST:
    keys = f"{os.environ['LANGFUSE_PUBLIC_KEY']}:{os.environ['LANGFUSE_SECRET_KEY']}"
    exporter = OTLPSpanExporter(                       # OTLP over HTTP: Langfuse does not take gRPC
        endpoint=f"{LANGFUSE_HOST}/api/public/otel/v1/traces",
        headers={"Authorization": "Basic " + base64.b64encode(keys.encode()).decode(),
                 "x-langfuse-ingestion-version": "4"})  # without it, traces can show up minutes later
    provider.add_span_processor(BatchSpanProcessor(exporter))
else:
    provider.add_span_processor(BatchSpanProcessor(OTLPSpanExporter(endpoint=PHOENIX)))
trace.set_tracer_provider(provider)
tracer = trace.get_tracer("billpay-bot")
client = OpenAI(base_url=llm.local_url(), api_key="ollama")


def chat(messages):
    with tracer.start_as_current_span(f"chat {MODEL}") as span:    # "{operation} {model}"
        span.set_attribute("gen_ai.operation.name", "chat")
        span.set_attribute("gen_ai.provider.name", "ollama")
        span.set_attribute("gen_ai.request.model", MODEL)
        resp = client.chat.completions.create(model=MODEL, messages=messages, reasoning_effort="none")
        span.set_attribute("gen_ai.usage.input_tokens", resp.usage.prompt_tokens)
        span.set_attribute("gen_ai.usage.output_tokens", resp.usage.completion_tokens)
        return resp.choices[0].message.content    # the text is not recorded: content capture is opt-in


def answer(question):
    with tracer.start_as_current_span("invoke_agent billpay-helper") as span:
        span.set_attribute("gen_ai.operation.name", "invoke_agent")
        return chat([{"role": "system", "content": "You help users of a fake bill-payment app. Be brief."},
                     {"role": "user", "content": question}])


if __name__ == "__main__":
    print(answer("When does AutoPay run?"))
    provider.shutdown()      # send any spans still waiting in the batch
