plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val appVersionProp = providers.gradleProperty("appVersion").orElse("1.0")
val appVersionCodeProp = providers.gradleProperty("appVersionCode").orElse("1")

android {
    namespace = "com.dolaniyo.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.dolaniyo.app"
        minSdk = 24
        targetSdk = 35
        versionCode = appVersionCodeProp.get().toInt()
        versionName = appVersionProp.get()
    }

    buildFeatures {
        buildConfig = true
    }

    signingConfigs {
        create("sideload") {
            fun envOr(name: String, fallback: String): String =
                System.getenv(name)?.takeIf { it.isNotBlank() } ?: fallback

            val envStoreFile = System.getenv("RELEASE_KEYSTORE_FILE")
            storeFile =
                if (!envStoreFile.isNullOrBlank()) file(envStoreFile) else file("../sideload.keystore")
            storePassword = envOr("RELEASE_KEYSTORE_PASSWORD", "android")
            keyAlias = envOr("RELEASE_KEY_ALIAS", "dolaniyo")
            keyPassword = envOr("RELEASE_KEY_PASSWORD", "android")
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName("sideload")
        }
        debug {
            signingConfig = signingConfigs.getByName("sideload")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.activity:activity-ktx:1.9.2")
    implementation("androidx.webkit:webkit:1.12.1")
}
