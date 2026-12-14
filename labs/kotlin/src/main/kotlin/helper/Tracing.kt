package helper

import io.opentelemetry.api.common.AttributeKey
import io.opentelemetry.api.trace.Span
import io.opentelemetry.api.trace.Tracer
import io.opentelemetry.sdk.common.CompletableResultCode
import io.opentelemetry.sdk.trace.SdkTracerProvider
import io.opentelemetry.sdk.trace.data.SpanData
import io.opentelemetry.sdk.trace.export.SimpleSpanProcessor
import io.opentelemetry.sdk.trace.export.SpanExporter
import java.util.concurrent.CopyOnWriteArrayList

/** Finished spans, kept in memory. No collector: a test or the parity run reads them here. */
class MemoryExporter : SpanExporter {
    val spans = CopyOnWriteArrayList<SpanData>()
    override fun export(batch: Collection<SpanData>): CompletableResultCode { spans.addAll(batch); return CompletableResultCode.ofSuccess() }
    override fun flush(): CompletableResultCode = CompletableResultCode.ofSuccess()
    override fun shutdown(): CompletableResultCode = CompletableResultCode.ofSuccess()
}

/** The span names of helper/trace.py: invoke_agent, retrieval, chat and execute_tool. Ids and counts go in, message text never does. */
class Tracing {
    val exporter = MemoryExporter()
    private val provider = SdkTracerProvider.builder().addSpanProcessor(SimpleSpanProcessor.create(exporter)).build()
    private val tracer: Tracer = provider.get("bill-pay-helper")

    fun <T> span(name: String, block: (Span) -> T): T {
        val span = tracer.spanBuilder(name).startSpan()
        try {
            span.makeCurrent().use { return block(span) }
        } catch (e: Throwable) {
            span.setAttribute("error.type", e.javaClass.simpleName)
            throw e
        } finally {
            span.end()
        }
    }

    fun names() = exporter.spans.map { it.name }
    fun clear() = exporter.spans.clear()
}

fun Span.set(key: String, values: List<String>): Span = setAttribute(AttributeKey.stringArrayKey(key), values)
