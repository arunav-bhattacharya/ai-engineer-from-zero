plugins {
    kotlin("jvm") version "2.4.21"
    kotlin("plugin.allopen") version "2.4.21"
    id("io.quarkus") version "3.40.2"
}

group = "dev.course"
version = "1.0.0"

repositories {
    mavenCentral()
}

val temporal = "1.42.0"

dependencies {
    implementation(enforcedPlatform("io.quarkus.platform:quarkus-bom:3.40.2"))
    implementation(platform("io.opentelemetry:opentelemetry-bom:1.69.0"))
    // the service: REST, JSON, a Postgres pool
    implementation("io.quarkus:quarkus-kotlin")
    implementation("io.quarkus:quarkus-rest-jackson")
    implementation("io.quarkus:quarkus-jdbc-postgresql")
    implementation("io.quarkus:quarkus-agroal")
    implementation("org.jetbrains.kotlin:kotlin-stdlib")
    // the vector type for JDBC
    implementation("com.pgvector:pgvector:0.1.6")
    // the approval and payment steps as a durable workflow
    implementation("io.temporal:temporal-sdk:$temporal")
    // spans, kept in memory: no collector
    implementation("io.opentelemetry:opentelemetry-sdk")

    testImplementation("io.quarkus:quarkus-junit5")
    testImplementation("io.temporal:temporal-testing:$temporal")
}

java {
    sourceCompatibility = JavaVersion.VERSION_25
    targetCompatibility = JavaVersion.VERSION_25
}

kotlin {
    compilerOptions {
        jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_25)
        javaParameters.set(true)
    }
}

// CDI beans must be open classes; Kotlin classes are final by default
allOpen {
    annotation("jakarta.ws.rs.Path")
    annotation("jakarta.enterprise.context.ApplicationScoped")
    annotation("io.quarkus.test.junit.QuarkusTest")
}

tasks.test {
    useJUnitPlatform()
    systemProperty("java.util.logging.manager", "org.jboss.logmanager.LogManager")
    // no Ryuk sidecar image: Quarkus stops the test database itself
    environment("TESTCONTAINERS_RYUK_DISABLED", "true")
    jvmArgs("--enable-native-access=ALL-UNNAMED", "--add-opens=java.base/java.lang.invoke=ALL-UNNAMED", "-XX:+EnableDynamicAgentLoading")
    // parity.py passes -Pparity.out=... -Pparity.seed=... [-Pparity.temporal=...]; ParityRunTest skips without them
    for (name in listOf("parity.out", "parity.seed", "parity.temporal", "helper.labs")) {
        providers.gradleProperty(name).orNull?.let { systemProperty(name, it) }
    }
    // one line for each test class, then the total
    addTestListener(object : TestListener {
        override fun beforeSuite(suite: TestDescriptor) {}
        override fun beforeTest(test: TestDescriptor) {}
        override fun afterTest(test: TestDescriptor, result: TestResult) {}
        override fun afterSuite(suite: TestDescriptor, result: TestResult) {
            val name = when {
                suite.parent == null -> "Total"
                suite.className != null && suite.parent?.className == null -> suite.className!!.substringAfterLast('.')
                else -> return                      // the classes run, or a container inside a class
            }
            println("%-14s tests %2d, failed %d, skipped %d".format(name, result.testCount, result.failedTestCount, result.skippedTestCount))
        }
    })
}

// dev mode (gradle quarkusDev): the same, so Dev Services starts only the database
tasks.quarkusDev {
    environmentVariables.put("TESTCONTAINERS_RYUK_DISABLED", "true")
}
