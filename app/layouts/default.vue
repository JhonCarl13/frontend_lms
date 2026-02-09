<template>
  <v-app>
    <v-app-bar elevation="0" class="border-b bg-white px-4" height="70">
      <v-app-bar-nav-icon variant="text" color="grey-darken-2" @click="drawer = !drawer"></v-app-bar-nav-icon>
      
      <v-toolbar-title class="d-flex align-center">
        <v-icon color="primary" class="me-2" size="30">mdi-rocket-launch</v-icon>
        <span class="text-h6 font-weight-black text-grey-darken-4" style="letter-spacing: -0.5px;">
          MINI <span class="text-primary">LMS</span>
        </span>
      </v-toolbar-title>

      <v-spacer></v-spacer>

      <v-chip 
        variant="flat" 
        color="blue-grey-lighten-5" 
        class="me-4 px-4 d-none d-sm-flex border"
        style="height: 40px;"
      >
        <v-icon start color="primary" icon="mdi-calendar-clock" class="me-2"></v-icon>
        <span class="text-blue-grey-darken-4 font-weight-black" style="font-size: 0.9rem; letter-spacing: 0.5px;">
          {{ currentDateTime }}
        </span>
      </v-chip>

      <v-menu rounded="xl" transition="slide-y-transition">
        <template v-slot:activator="{ props }">
          <v-btn v-bind="props" class="text-none" rounded="xl">
            <v-avatar size="32" class="me-2 border">
              <v-img src="https://cdn.vuetifyjs.com/images/john.jpg"></v-img>
            </v-avatar>
            <span class="font-weight-bold text-grey-darken-3">Admin</span>
            <v-icon end icon="mdi-chevron-down" size="small"></v-icon>
          </v-btn>
        </template>
        <v-list class="pa-2" min-width="200">
          <v-list-item prepend-icon="mdi-account-outline" title="My Profile" rounded="lg"></v-list-item>
          <v-divider class="my-2"></v-divider>
          <v-list-item prepend-icon="mdi-logout" title="Logout" color="red" rounded="lg"></v-list-item>
        </v-list>
      </v-menu>
    </v-app-bar>

    <v-navigation-drawer v-model="drawer" class="bg-grey-darken-4 border-0" elevation="0" width="280">
      <div class="pa-6 mb-2">
        <v-card color="grey-darken-3" rounded="xl" class="pa-4 border-0 shadow-sm" flat>
          <div class="d-flex align-center">
            <v-avatar size="48" color="primary" class="me-3 elevation-2">
              <v-icon color="white">mdi-shield-check</v-icon>
            </v-avatar>
            <div>
              <div class="text-subtitle-1 font-weight-black text-white line-height-1">LMS Admin</div>
              <div class="text-caption text-grey-lighten-1">Master Controller</div>
            </div>
          </div>
        </v-card>
      </div>

      <v-list nav class="px-4">
        <v-list-subheader class="text-grey-lighten-1 font-weight-bold text-uppercase px-4 mb-2" style="font-size: 0.65rem; letter-spacing: 1px;">
          Main Menu
        </v-list-subheader>

        <v-list-item to="/dashboard" prepend-icon="mdi-view-dashboard-outline" title="Dashboard" class="nav-item mb-2" rounded="xl" active-class="active-dashboard"></v-list-item>
        <v-list-item to="/courses" prepend-icon="mdi-book-multiple-outline" title="Courses" class="nav-item mb-2" rounded="xl" active-class="active-courses"></v-list-item>
        <v-list-item to="/students" prepend-icon="mdi-account-group-outline" title="Students" class="nav-item mb-2" rounded="xl" active-class="active-students"></v-list-item>
        <v-list-item to="/enrollments" prepend-icon="mdi-link-variant" title="Enrollments" class="nav-item mb-2" rounded="xl" active-class="active-enrollments"></v-list-item>
      </v-list>

      <template v-slot:append>
        <div class="pa-6">
          <v-btn block color="red-lighten-1" variant="tonal" rounded="xl" class="text-none font-weight-bold" prepend-icon="mdi-logout-variant" to="/login">
            Sign Out
          </v-btn>
        </div>
      </template>
    </v-navigation-drawer>

    <v-main class="bg-blue-grey-lighten-5">
      <div class="pa-4">
        <slot />
      </div>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const drawer = ref(true)
const currentDateTime = ref('')

// Function para i-update yung date at time live
const updateClock = () => {
  const now = new Date()
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true 
  }
  currentDateTime.value = now.toLocaleString('en-US', options)
}

let timer
onMounted(() => {
  updateClock()
  timer = setInterval(updateClock, 1000) // Update bawat segundo
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<style scoped>
/* Navigation Item Styles */
.nav-item {
  color: #94a3b8 !important;
  transition: all 0.3s ease;
}

.nav-item :deep(.v-list-item-title) {
  font-weight: 600 !important;
  font-size: 0.95rem;
}

/* Individual Active States */
.active-dashboard {
  background: linear-gradient(135deg, #6366f1 0%, #4338ca 100%) !important;
  color: white !important;
  box-shadow: 0 4px 15px rgba(99, 102, 241, 0.35) !important;
}

.active-courses {
  background: linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%) !important;
  color: white !important;
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.35) !important;
}

.active-students {
  background: linear-gradient(135deg, #10b981 0%, #065f46 100%) !important;
  color: white !important;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.35) !important;
}

.active-enrollments {
  background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%) !important;
  color: white !important;
  box-shadow: 0 4px 15px rgba(6, 182, 212, 0.35) !important;
}

.line-height-1 { line-height: 1.2; }
.border-b { border-bottom: 1px solid #e2e8f0 !important; }

/* Custom class para sa Date Text kung sakali gusto mo pang itiman */
.text-blue-grey-darken-4 {
  color: #263238 !important; /* Pinakamaitim na version ng blue-grey */
}
</style>