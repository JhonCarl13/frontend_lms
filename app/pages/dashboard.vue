<template>
  <v-container class="py-10">
    <v-row class="mb-8" align="center">
      <v-col cols="12" md="8">
        <h1 class="text-h2 font-weight-black text-grey-darken-4">LMS Dashboard</h1>
        <p class="text-h6 text-medium-emphasis font-weight-regular mt-2">
          Welcome back! Here's what's happening in your learning system today.
        </p>
      </v-col>
      <v-col cols="12" md="4" class="text-md-right">
        <v-chip size="large" color="white" class="px-6 shadow-sm font-weight-bold border" elevation="1">
          <v-icon start color="primary" class="me-2">mdi-calendar-clock</v-icon>
          {{ currentDate }}
        </v-chip>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="4">
        <v-card rounded="xl" elevation="4" class="stat-card overflow-hidden border-0 bg-gradient-primary text-white">
          <v-card-text class="pa-6">
            <div class="d-flex justify-space-between align-start">
              <div>
                <p class="text-overline mb-0 opacity-80">Total Courses</p>
                <h2 class="text-h2 font-weight-black mb-2">{{ courseCount }}</h2>
              </div>
              <v-avatar color="white" variant="tonal" size="56" class="glass-effect">
                <v-icon size="32">mdi-book-open-page-variant</v-icon>
              </v-avatar>
            </div>
            <v-btn to="/courses" variant="text" block class="justify-start mt-4 text-none font-weight-bold px-0 bg-glass" append-icon="mdi-arrow-right">
              Manage Curriculum
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card rounded="xl" elevation="4" class="stat-card overflow-hidden border-0 bg-gradient-success text-white">
          <v-card-text class="pa-6">
            <div class="d-flex justify-space-between align-start">
              <div>
                <p class="text-overline mb-0 opacity-80">Total Students</p>
                <h2 class="text-h2 font-weight-black mb-2">{{ studentCount }}</h2>
              </div>
              <v-avatar color="white" variant="tonal" size="56" class="glass-effect">
                <v-icon size="32">mdi-account-school</v-icon>
              </v-avatar>
            </div>
            <v-btn to="/students" variant="text" block class="justify-start mt-4 text-none font-weight-bold px-0 bg-glass" append-icon="mdi-arrow-right">
              View Student Roster
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card rounded="xl" elevation="4" class="stat-card overflow-hidden border-0 bg-gradient-info text-white">
          <v-card-text class="pa-6">
            <div class="d-flex justify-space-between align-start">
              <div>
                <p class="text-overline mb-0 opacity-80">Active Enrollments</p>
                <h2 class="text-h2 font-weight-black mb-2">{{ enrollmentCount }}</h2>
              </div>
              <v-avatar color="white" variant="tonal" size="56" class="glass-effect">
                <v-icon size="32">mdi-clipboard-check-multiple</v-icon>
              </v-avatar>
            </div>
            <v-btn to="/enrollments" variant="text" block class="justify-start mt-4 text-none font-weight-bold px-0 bg-glass" append-icon="mdi-arrow-right">
              Track Progress
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-8">
      <v-col cols="12" md="8">
        <v-card rounded="xl" elevation="2" class="border shadow-lg">
          <v-card-title class="pa-6 d-flex align-center">
            <v-icon color="primary" class="me-3">mdi-pulse</v-icon>
            <span class="font-weight-bold">System Recent Activity</span>
            <v-spacer></v-spacer>
            <v-btn variant="tonal" size="small" color="primary" rounded="lg">View All Logs</v-btn>
          </v-card-title>
          <v-divider></v-divider>
          <v-list lines="three" class="pa-0 overflow-hidden">
            <v-list-item
              v-for="(activity, i) in activities"
              :key="i"
              class="pa-4 border-b hover-bg transition-all"
            >
              <template v-slot:prepend>
                <v-avatar :color="activity.color" variant="tonal" class="me-4 shadow-sm">
                  <v-icon size="20">{{ activity.icon }}</v-icon>
                </v-avatar>
              </template>
              <v-list-item-title class="font-weight-bold text-body-1">{{ activity.title }}</v-list-item-title>
              <v-list-item-subtitle class="mt-1">{{ activity.desc }}</v-list-item-subtitle>
              <template v-slot:append>
                <span class="text-caption font-weight-medium text-grey">{{ activity.time }}</span>
              </template>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card rounded="xl" elevation="2" class="border bg-grey-lighten-5 h-100">
          <v-card-title class="pa-6 font-weight-bold">System Status</v-card-title>
          <v-card-text class="pa-6 pt-0">
            <div class="mb-6">
              <div class="d-flex justify-space-between mb-2">
                <span class="text-body-2 font-weight-bold">Database Health</span>
                <span class="text-caption font-weight-black text-success">OPTIMAL</span>
              </div>
              <v-progress-linear color="success" model-value="98" rounded height="8"></v-progress-linear>
            </div>
            
            <v-alert
              density="compact"
              variant="tonal"
              color="info"
              icon="mdi-information-outline"
              class="rounded-lg text-caption mb-4"
            >
              Connected to PostgreSQL: Strapi 5 Production API
            </v-alert>

            <v-btn block color="secondary" variant="outlined" rounded="lg" prepend-icon="mdi-cog" class="text-none mt-4 font-weight-bold">
              System Settings
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'

const config = useRuntimeConfig()
const api = config.public.apiBase

// Counts
const courseCount = ref(0)
const studentCount = ref(0)
const enrollmentCount = ref(0)

const currentDate = computed(() => {
  return new Intl.DateTimeFormat('en-PH', { 
    dateStyle: 'full', 
    timeStyle: 'short' 
  }).format(new Date())
})

// Mocked activities with more detail
const activities = ref([
  { title: 'New Student Profile', desc: 'Rovic Dela Cruz joined BSIT Program', icon: 'mdi-account-plus', color: 'success', time: '2 mins ago' },
  { title: 'Course Content Updated', desc: 'Added 4 new modules to IT-101 Database Systems', icon: 'mdi-book-sync', color: 'primary', time: '45 mins ago' },
  { title: 'Security Sync', desc: 'Strapi permission tokens refreshed successfully', icon: 'mdi-shield-check', color: 'info', time: '2 hrs ago' },
  { title: 'Database Cleanup', desc: 'Automated pruning of stale enrollment logs', icon: 'mdi-database-cog', color: 'warning', time: '5 hrs ago' }
])

onMounted(async () => {
  try {
    const [cRes, sRes, eRes] = await Promise.all([
      $fetch(`${api}/courses`),
      $fetch(`${api}/students`),
      $fetch(`${api}/enrollments`)
    ])

    courseCount.value = cRes.data?.length || 0
    studentCount.value = sRes.data?.length || 0
    enrollmentCount.value = eRes.data?.length || 0
  } catch (err) {
    console.error("Dashboard Sync Error:", err)
  }
})
</script>

<style scoped>
/* Gradient Backgrounds */
.bg-gradient-primary { background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); }
.bg-gradient-success { background: linear-gradient(135deg, #065f46 0%, #10b981 100%); }
.bg-gradient-info { background: linear-gradient(135deg, #1e40af 0%, #06b6d4 100%); }

.glass-effect {
  background: rgba(255, 255, 255, 0.2) !important;
  backdrop-filter: blur(10px);
}

.bg-glass {
  background: rgba(255, 255, 255, 0.1) !important;
  border-radius: 8px !important;
}

.bg-glass:hover {
  background: rgba(255, 255, 255, 0.25) !important;
}

.stat-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.stat-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 30px -10px rgba(0,0,0,0.3) !important;
}

.hover-bg:hover {
  background-color: #f8fafc !important;
}

.transition-all {
  transition: all 0.2s ease;
}

.shadow-sm { box-shadow: 0 1px 3px rgba(0,0,0,0.05) !important; }
.shadow-lg { box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1) !important; }
</style>