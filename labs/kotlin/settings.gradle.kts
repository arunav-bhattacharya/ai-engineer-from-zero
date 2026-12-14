// The Kotlin path of the bill-pay helper (labs/kotlin/README.md). Gradle only: no wrapper.
// Run from labs/kotlin:  gradle test   (needs Docker: Quarkus starts pgvector/pgvector:pg18 for the tests)
pluginManagement {
    repositories {
        mavenCentral()
        gradlePluginPortal()
    }
}

rootProject.name = "helper-kotlin"
