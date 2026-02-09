<template>
  <v-container class="fill-height login-bg" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4" lg="3">
        <v-card class="login-card pa-6" elevation="24" rounded="xl">
          <v-card-item class="text-center pb-8">
            <v-avatar color="primary" size="80" class="mb-4 elevation-10 shadow-glow">
              <v-icon size="45" color="white">mdi-rocket-launch</v-icon>
            </v-avatar>
            
            <v-card-title class="text-h4 font-weight-black text-grey-darken-4 mb-1">
              MINI <span class="text-primary">LMS</span>
            </v-card-title>
            <p class="text-body-2 text-medium-emphasis font-weight-medium">
              Management Portal System v2.0
            </p>
          </v-card-item>

          <v-card-text>
            <v-form @submit.prevent="handleLogin">
              <div class="mb-4">
                <v-label class="text-caption font-weight-bold text-primary mb-2 ms-1">USER IDENTIFICATION</v-label>
                <v-text-field
                  v-model="username"
                  placeholder="Username or Email"
                  prepend-inner-icon="mdi-account-circle-outline"
                  variant="outlined"
                  density="comfortable"
                  rounded="lg"
                  color="primary"
                  bg-color="grey-lighten-5"
                  hide-details="auto"
                  required
                ></v-text-field>
              </div>

              <div class="mb-2">
                <v-label class="text-caption font-weight-bold text-primary mb-2 ms-1">SECURITY KEY</v-label>
                <v-text-field
                  v-model="password"
                  placeholder="Password"
                  prepend-inner-icon="mdi-lock-outline"
                  type="password"
                  variant="outlined"
                  density="comfortable"
                  rounded="lg"
                  color="primary"
                  bg-color="grey-lighten-5"
                  hide-details="auto"
                  required
                ></v-text-field>
              </div>

              <div class="d-flex justify-end mb-6">
                <v-btn variant="text" size="x-small" color="primary" class="text-none font-weight-bold">
                  Forgot Security Key?
                </v-btn>
              </div>

              <v-btn
                :loading="loading"
                block
                size="x-large"
                type="submit"
                rounded="xl"
                class="login-btn text-none font-weight-black elevation-8"
              >
                LOGIN
                <template v-slot:append>
                  <v-icon>mdi-arrow-right</v-icon>
                </template>
              </v-btn>
            </v-form>
          </v-card-text>

          <v-card-text class="text-center pt-6">
            <p class="text-caption text-grey">
              &copy; 2026 Mini LMS Production • Strapi 5 Secure
            </p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
definePageMeta({
  layout: 'blank'
})

const router = useRouter()
const username = ref('')
const password = ref('')
const loading = ref(false)

const handleLogin = () => {
  if (username.value && password.value) {
    loading.value = true
    setTimeout(() => {
      loading.value = false
      router.push('/dashboard')
    }, 1200)
  } else {
    // Mas professional na alert tropa
    alert("Authentication Failed: Please provide valid credentials.")
  }
}
</script>

<style scoped>
/* Gradient Background katulad ng Dashboard theme */
.login-bg {
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  position: relative;
  overflow: hidden;
}

/* Background "Blobs" para sa modern feel */
.login-bg::before {
  content: "";
  position: absolute;
  top: -10%;
  right: -5%;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, rgba(255, 255, 255, 0) 70%);
  border-radius: 50%;
}

.login-card {
  border: 1px solid rgba(255, 255, 255, 0.8) !important;
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.9) !important;
}

/* Gradient Button para match sa sidebar */
.login-btn {
  background: linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%) !important;
  color: white !important;
  letter-spacing: 1px;
}

.shadow-glow {
  box-shadow: 0 10px 20px rgba(59, 130, 246, 0.3) !important;
}

/* Transition effects */
.login-card {
  transition: transform 0.3s ease;
}

.login-card:hover {
  transform: translateY(-5px);
}
</style>