// src/main/kotlin/org/acme/TickResource.kt in ~/code/hello-kotlin (from the "Set up your Mac" lesson)
package org.acme

import io.smallrye.mutiny.Multi
import jakarta.ws.rs.GET
import jakarta.ws.rs.Path
import jakarta.ws.rs.Produces
import jakarta.ws.rs.core.MediaType
import org.jboss.resteasy.reactive.RestStreamElementType
import java.time.Duration

const val FAIL = false      // step 3: set it to true, save, and curl again

@Path("/ticks")
class TickResource {
    @GET
    @Produces(MediaType.SERVER_SENT_EVENTS)
    @RestStreamElementType(MediaType.TEXT_PLAIN)
    fun ticks(): Multi<String> = Multi.createFrom().ticks().every(Duration.ofMillis(300))
        .select().first(5)
        .map { n -> if (FAIL && n == 3L) throw IllegalStateException("model overloaded") else "token $n" }
        .onCompletion().continueWith("done")
}
