<template>
  <v-container class="py-10">
    <v-row class="mb-8" align="center">
      <v-col cols="12" md="7">
        <div class="d-flex align-center">
          <v-avatar color="info-lighten-4" size="64" class="me-4 elevation-2">
            <v-icon color="info" size="32">mdi-notebook-check-outline</v-icon>
          </v-avatar>
          <div>
            <h1 class="text-h3 font-weight-black text-grey-darken-4 mb-1">Enrollments</h1>
            <p class="text-body-1 text-medium-emphasis font-weight-medium">Manage academic pairings and student progress</p>
          </div>
        </div>
      </v-col>
      
      <v-col cols="12" md="5" class="d-flex justify-md-end align-center">
        <v-text-field
          v-model="search"
          prepend-inner-icon="mdi-magnify"
          label="Search records..."
          variant="outlined"
          hide-details
          density="comfortable"
          rounded="xl"
          class="me-4 bg-white shadow-sm"
          style="max-width: 300px;"
        ></v-text-field>
        
        <v-btn 
          color="info" 
          size="large"
          prepend-icon="mdi-plus-thick" 
          elevation="4"
          rounded="xl"
          class="text-none font-weight-bold px-6 bg-gradient-info border-0"
          @click="openDialog"
        >
          New Enrollment
        </v-btn>
      </v-col>
    </v-row>

    <v-card elevation="2" rounded="xl" class="border-0 overflow-hidden shadow-lg">
      <div class="bg-gradient-info py-1"></div>

      <v-data-table 
        :headers="headers" 
        :items="enrollments" 
        :search="search"
        :loading="loading"
        hover
        class="custom-table"
      >
        <template v-slot:item.student="{ item }">
          <div class="d-flex align-center py-3">
            <v-avatar size="42" color="info" variant="tonal" class="me-3 font-weight-bold border">
              {{ item.student?.FullName?.charAt(0).toUpperCase() }}
            </v-avatar>
            <div>
              <div class="text-subtitle-2 font-weight-black text-grey-darken-4">
                {{ item.student?.FullName || 'Unknown' }}
              </div>
              <v-chip size="x-small" variant="text" class="pa-0 text-info font-weight-bold">
                ID: {{ item.student?.StudentNumber || 'N/A' }}
              </v-chip>
            </div>
          </div>
        </template>

        <template v-slot:item.course="{ item }">
          <div class="py-3">
            <div class="text-body-2 font-weight-bold text-grey-darken-3 mb-1">
              {{ item.course?.Title || 'No Course' }}
            </div>
            <v-chip size="x-small" variant="flat" color="blue-grey-lighten-5" class="text-uppercase font-weight-black text-blue-grey-darken-2">
              <v-icon start size="10">mdi-tag-outline</v-icon>
              {{ item.course?.Code || 'N/A' }}
            </v-chip>
          </div>
        </template>

        <template v-slot:item.enrollmentStatus="{ item }">
          <v-chip
            :color="getStatusColor(item.enrollmentStatus)"
            size="small"
            variant="flat"
            class="text-uppercase font-weight-black px-4 shadow-sm"
            style="letter-spacing: 0.5px; font-size: 0.65rem;"
          >
            <v-icon start size="14" class="me-1">
              {{ getStatusIcon(item.enrollmentStatus) }}
            </v-icon>
            {{ item.enrollmentStatus || 'PENDING' }}
          </v-chip>
        </template>
        
        <template v-slot:item.actions="{ item }">
          <div class="d-flex justify-end">
            <v-btn 
              icon="mdi-file-document-edit" 
              variant="text" 
              color="info" 
              size="small" 
              class="hover-scale me-1" 
              @click="editItem(item)"
            ></v-btn>
            <v-btn 
              icon="mdi-trash-can-outline" 
              variant="text" 
              color="red-lighten-2" 
              size="small" 
              class="hover-scale" 
              @click="deleteItem(item)"
            ></v-btn>
          </div>
        </template>
        
        <template v-slot:loading>
          <v-skeleton-loader type="table-row-divider@5"></v-skeleton-loader>
        </template>

        <template v-slot:no-data>
          <v-sheet class="pa-12 text-center" color="transparent">
            <v-icon size="80" color="grey-lighten-3" class="mb-4">mdi-folder-account-outline</v-icon>
            <h3 class="text-h6 text-grey-darken-1 font-weight-bold">No Records Found</h3>
            <p class="text-body-2 text-grey">Start by enrolling your students to their courses.</p>
          </v-sheet>
        </template>
      </v-data-table>
    </v-card>

    <v-dialog v-model="dialog" max-width="550px" persistent transition="scale-transition">
      <v-card rounded="xl" class="pa-2 overflow-hidden">
        <v-card-title class="pa-6 d-flex align-center">
          <v-avatar color="info" variant="tonal" class="me-3" size="40">
            <v-icon>{{ editedIndex === -1 ? 'mdi-plus-box' : 'mdi-pencil-box' }}</v-icon>
          </v-avatar>
          <span class="text-h5 font-weight-black">{{ editedIndex === -1 ? 'New Enrollment' : 'Modify Record' }}</span>
          <v-spacer></v-spacer>
          <v-btn icon="mdi-close" variant="text" size="small" rounded="xl" @click="dialog = false"></v-btn>
        </v-card-title>

        <v-divider></v-divider>

        <v-card-text class="pa-8">
          <v-row>
            <v-col cols="12">
              <v-label class="text-subtitle-2 mb-2 font-weight-bold text-info">SEARCH STUDENT</v-label>
              <v-select
                v-model="editedItem.student"
                :items="studentOptions"
                item-title="name"
                item-value="id"
                placeholder="Assign a student"
                variant="outlined"
                density="comfortable"
                rounded="lg"
                prepend-inner-icon="mdi-account-search-outline"
                :loading="optionsLoading"
                color="info"
              ></v-select>
            </v-col>

            <v-col cols="12">
              <v-label class="text-subtitle-2 mb-2 font-weight-bold text-info">ASSIGN COURSE</v-label>
              <v-select
                v-model="editedItem.course"
                :items="courseOptions"
                item-title="title"
                item-value="id"
                placeholder="Select from curriculum"
                variant="outlined"
                density="comfortable"
                rounded="lg"
                prepend-inner-icon="mdi-book-education-outline"
                :loading="optionsLoading"
                color="info"
              ></v-select>
            </v-col>

            <v-col cols="12">
              <v-label class="text-subtitle-2 mb-2 font-weight-bold text-info">CURRENT STATUS</v-label>
              <v-select
                v-model="editedItem.enrollmentStatus"
                :items="['Enrolled', 'Completed', 'Dropped']"
                variant="outlined"
                density="comfortable"
                rounded="lg"
                prepend-inner-icon="mdi-star-cog-outline"
                color="info"
              ></v-select>
            </v-col>
          </v-row>
        </v-card-text>

        <v-divider></v-divider>

        <v-card-actions class="pa-6">
          <v-spacer></v-spacer>
          <v-btn variant="text" color="grey-darken-1" rounded="xl" class="px-6 text-none font-weight-bold" @click="dialog = false">Cancel</v-btn>
          <v-btn color="info" variant="elevated" rounded="xl" class="px-10 text-none font-weight-bold bg-gradient-info shadow-md" @click="save">
            {{ editedIndex === -1 ? 'Confirm Enrollment' : 'Save Changes' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" :color="snackbarColor" rounded="pill" location="bottom center" class="mb-4">
      <div class="d-flex align-center">
        <v-icon start size="20" class="me-2">{{ snackbarColor === 'success' ? 'mdi-check-circle' : 'mdi-alert-circle' }}</v-icon>
        <span class="font-weight-bold">{{ snackbarText }}</span>
      </div>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const config = useRuntimeConfig()
const api = config.public.apiBase

const enrollments = ref([])
const studentOptions = ref([])
const courseOptions = ref([])
const search = ref('')
const loading = ref(false)
const optionsLoading = ref(false)
const dialog = ref(false)
const snackbar = ref(false)
const snackbarText = ref('')
const snackbarColor = ref('success')
const editedIndex = ref(-1)

const headers = [
  { title: 'STUDENT PROFILE', key: 'student', width: '300px', sortable: true },
  { title: 'COURSE ENROLLED', key: 'course', sortable: true },
  { title: 'STATUS', key: 'enrollmentStatus', align: 'center', width: '150px' },
  { title: 'ACTIONS', key: 'actions', sortable: false, align: 'end', width: '120px' },
]

const editedItem = ref({ student: null, course: null, enrollmentStatus: 'Enrolled' })

const fetchEnrollments = async () => {
  loading.value = true
  try {
    const response = await $fetch(`${api}/enrollments?populate=*`)
    if (response?.data) enrollments.value = response.data 
  } catch (e) {
    showNotify('Error syncing records', 'error')
  } finally {
    loading.value = false
  }
}

const fetchOptions = async () => {
  optionsLoading.value = true
  try {
    const [sRes, cRes] = await Promise.all([
      $fetch(`${api}/students`),
      $fetch(`${api}/courses`)
    ])
    if (sRes.data) studentOptions.value = sRes.data.map(s => ({ id: s.id, name: s.FullName }))
    if (cRes.data) courseOptions.value = cRes.data.map(c => ({ id: c.id, title: c.Title }))
  } catch (e) {
    showNotify('Error loading student/course lists', 'error')
  } finally {
    optionsLoading.value = false
  }
}

const save = async () => {
  if (!editedItem.value.student || !editedItem.value.course) {
    showNotify('Assignment details missing', 'warning')
    return
  }
  
  try {
    const payload = { 
      data: {
        student: editedItem.value.student,
        course: editedItem.value.course,
        enrollmentStatus: editedItem.value.enrollmentStatus 
      }
    }
    
    if (editedIndex.value > -1) {
      const docId = enrollments.value[editedIndex.value].documentId
      await $fetch(`${api}/enrollments/${docId}`, { method: 'PUT', body: payload })
      showNotify('Enrollment record updated!')
    } else {
      await $fetch(`${api}/enrollments`, { method: 'POST', body: payload })
      showNotify('New enrollment successful!')
    }
    fetchEnrollments()
    dialog.value = false
  } catch (e) {
    showNotify('Failed to save record', 'error')
  }
}

const deleteItem = async (item) => {
  if (confirm(`Unenroll ${item.student?.FullName}?`)) {
    try {
      const docId = item.documentId
      await $fetch(`${api}/enrollments/${docId}`, { method: 'DELETE' })
      showNotify('Record removed', 'warning')
      fetchEnrollments()
    } catch (e) {
      showNotify('Delete failed', 'error')
    }
  }
}

const editItem = (item) => {
  editedIndex.value = enrollments.value.indexOf(item)
  fetchOptions()
  editedItem.value = {
    student: item.student?.id,
    course: item.course?.id,
    enrollmentStatus: item.enrollmentStatus
  }
  dialog.value = true
}

const openDialog = () => {
  editedIndex.value = -1
  editedItem.value = { student: null, course: null, enrollmentStatus: 'Enrolled' }
  fetchOptions()
  dialog.value = true
}

// Helpers
const getStatusColor = (status) => {
  if (status === 'Completed') return 'success'
  if (status === 'Dropped') return 'red-lighten-2'
  return 'info'
}

const getStatusIcon = (status) => {
  if (status === 'Completed') return 'mdi-check-decagram'
  if (status === 'Dropped') return 'mdi-account-cancel'
  return 'mdi-clock-check-outline'
}

const showNotify = (text, color = 'success') => {
  snackbarText.value = text
  snackbarColor.value = color
  snackbar.value = true
}

onMounted(() => fetchEnrollments())
</script>

<style scoped>
.bg-gradient-info { 
  background: linear-gradient(135deg, #0891b2 0%, #06b6d4 100%) !important; 
}

.hover-scale:hover {
  transform: scale(1.2);
  transition: transform 0.2s ease;
}

.shadow-lg { box-shadow: 0 10px 15px -3px rgba(0,0,0,0.08) !important; }

.custom-table :deep(thead) {
  background-color: #f8fafc !important;
}
.custom-table :deep(th) {
  font-weight: 800 !important;
  color: #0f172a !important;
  text-transform: uppercase;
  font-size: 0.7rem !important;
  letter-spacing: 1.2px;
}
</style>