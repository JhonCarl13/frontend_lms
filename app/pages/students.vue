<template>
  <v-container class="py-10">
    <v-row class="mb-8" align="center">
      <v-col cols="12" md="7">
        <div class="d-flex align-center">
          <v-avatar color="success-lighten-4" size="64" class="me-4 elevation-2">
            <v-icon color="success" size="32">mdi-account-school-outline</v-icon>
          </v-avatar>
          <div>
            <h1 class="text-h3 font-weight-black text-grey-darken-4 mb-1">Students</h1>
            <p class="text-body-1 text-medium-emphasis font-weight-medium">Manage student profiles and academic identities</p>
          </div>
        </div>
      </v-col>
      
      <v-col cols="12" md="5" class="d-flex justify-md-end align-center">
        <v-text-field
          v-model="search"
          prepend-inner-icon="mdi-magnify"
          label="Find a student..."
          variant="outlined"
          hide-details
          density="comfortable"
          rounded="xl"
          class="me-4 bg-white shadow-sm"
          style="max-width: 300px;"
        ></v-text-field>
        
        <v-btn 
          color="success" 
          size="large"
          prepend-icon="mdi-plus" 
          elevation="4"
          rounded="xl"
          class="text-none font-weight-bold px-6 bg-gradient-success border-0"
          @click="openDialog"
        >
          Add Student
        </v-btn>
      </v-col>
    </v-row>

    <v-card elevation="2" rounded="xl" class="border-0 overflow-hidden shadow-lg">
      <div class="bg-gradient-success py-1"></div>

      <v-data-table 
        :headers="headers" 
        :items="students" 
        :search="search"
        :loading="loading"
        hover
        class="custom-table"
      >
        <template v-slot:item.StudentNumber="{ item }">
          <v-chip size="small" variant="tonal" color="success" class="font-weight-black px-4">
            {{ item.StudentNumber }}
          </v-chip>
        </template>

        <template v-slot:item.FullName="{ item }">
          <div class="d-flex align-center py-3">
            <v-avatar size="40" color="success" variant="tonal" class="me-3 font-weight-bold border">
              {{ item.FullName?.charAt(0).toUpperCase() }}
            </v-avatar>
            <div class="d-flex flex-column">
              <span class="text-subtitle-2 font-weight-bold text-grey-darken-3">{{ item.FullName }}</span>
            </div>
          </div>
        </template>

        <template v-slot:item.Email="{ item }">
          <div class="d-flex align-center">
            <v-icon size="16" color="success-lighten-1" class="me-2">mdi-email-fast-outline</v-icon>
            <span class="text-body-2 text-medium-emphasis">{{ item.Email }}</span>
          </div>
        </template>

        <template v-slot:item.actions="{ item }">
          <div class="d-flex justify-end">
            <v-btn 
              icon="mdi-account-edit-outline" 
              variant="text" 
              color="success" 
              size="small" 
              class="hover-scale me-1"
              @click="editItem(item)"
            ></v-btn>
            <v-btn 
              icon="mdi-account-remove-outline" 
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
            <v-icon size="80" color="grey-lighten-3" class="mb-4">mdi-account-search-outline</v-icon>
            <h3 class="text-h6 text-grey-darken-1 font-weight-bold">No Students Record</h3>
            <p class="text-body-2 text-grey">Start building your community by adding a student.</p>
          </v-sheet>
        </template>
      </v-data-table>
    </v-card>

    <v-dialog v-model="dialog" max-width="550px" persistent transition="scale-transition">
      <v-card rounded="xl" class="pa-2 overflow-hidden">
        <v-card-title class="pa-6 d-flex align-center">
          <v-avatar color="success" variant="tonal" class="me-3" size="40">
            <v-icon>{{ editedIndex === -1 ? 'mdi-account-plus' : 'mdi-account-edit' }}</v-icon>
          </v-avatar>
          <span class="text-h5 font-weight-black">{{ editedIndex === -1 ? 'Register Student' : 'Edit Profile' }}</span>
          <v-spacer></v-spacer>
          <v-btn icon="mdi-close" variant="text" size="small" rounded="xl" @click="close"></v-btn>
        </v-card-title>

        <v-divider></v-divider>

        <v-card-text class="pa-8">
          <v-row>
            <v-col cols="12">
              <v-label class="text-subtitle-2 mb-2 font-weight-bold text-success">COMPLETE NAME</v-label>
              <v-text-field 
                v-model="editedItem.FullName" 
                placeholder="Juan Dela Cruz"
                variant="outlined" 
                density="comfortable"
                rounded="lg"
                prepend-inner-icon="mdi-account-outline"
                color="success"
              ></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-label class="text-subtitle-2 mb-2 font-weight-bold text-success">STUDENT ID NUMBER</v-label>
              <v-text-field 
                v-model="editedItem.StudentNumber" 
                placeholder="2026-0001"
                variant="outlined" 
                density="comfortable"
                rounded="lg"
                prepend-inner-icon="mdi-card-account-details-outline"
                color="success"
              ></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-label class="text-subtitle-2 mb-2 font-weight-bold text-success">EMAIL ADDRESS</v-label>
              <v-text-field 
                v-model="editedItem.Email" 
                placeholder="juan@lms.edu"
                variant="outlined" 
                density="comfortable"
                rounded="lg"
                prepend-inner-icon="mdi-email-outline"
                color="success"
              ></v-text-field>
            </v-col>
          </v-row>
        </v-card-text>

        <v-divider></v-divider>

        <v-card-actions class="pa-6">
          <v-spacer></v-spacer>
          <v-btn variant="text" color="grey-darken-1" rounded="xl" class="px-6 text-none font-weight-bold" @click="close">Cancel</v-btn>
          <v-btn color="success" variant="elevated" rounded="xl" class="px-10 text-none font-weight-bold bg-gradient-success shadow-md" @click="save">
            {{ editedIndex === -1 ? 'Register' : 'Save Changes' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" :color="snackbarColor" rounded="pill" location="bottom center" class="mb-4 elevation-12">
      <div class="d-flex align-center">
        <v-icon start class="me-2">{{ snackbarColor === 'success' ? 'mdi-check-circle' : 'mdi-alert-circle' }}</v-icon>
        <span class="font-weight-bold">{{ snackbarText }}</span>
      </div>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const config = useRuntimeConfig()
const api = config.public.apiBase

const students = ref([])
const search = ref('')
const loading = ref(false)
const dialog = ref(false)
const snackbar = ref(false)
const snackbarText = ref('')
const snackbarColor = ref('success')
const editedIndex = ref(-1)

const headers = [
  { title: 'STUDENT ID', key: 'StudentNumber', align: 'start', width: '150px', sortable: true },
  { title: 'FULL NAME', key: 'FullName', sortable: true },
  { title: 'EMAIL ADDRESS', key: 'Email', sortable: true },
  { title: 'ACTIONS', key: 'actions', sortable: false, align: 'end', width: '120px' },
]

const editedItem = ref({ FullName: '', StudentNumber: '', Email: '' })
const defaultItem = { FullName: '', StudentNumber: '', Email: '' }

const fetchStudents = async () => {
  loading.value = true
  try {
    const response = await $fetch(`${api}/students`)
    if (response?.data) students.value = response.data
  } catch (err) {
    showNotification('Database sync failed', 'error')
  } finally {
    loading.value = false
  }
}

const save = async () => {
  if (!editedItem.value.FullName || !editedItem.value.StudentNumber) {
    showNotification('Name and Student Number are required', 'error')
    return
  }
  try {
    const payload = { data: editedItem.value }
    if (editedIndex.value > -1) {
      const docId = students.value[editedIndex.value].documentId
      await $fetch(`${api}/students/${docId}`, { method: 'PUT', body: payload })
      showNotification('Profile updated successfully!')
    } else {
      await $fetch(`${api}/students`, { method: 'POST', body: payload })
      showNotification('Student added to directory!')
    }
    await fetchStudents()
    close()
  } catch (err) {
    showNotification('Save operation failed', 'error')
  }
}

const deleteItem = async (item) => {
  if (confirm(`Remove ${item.FullName} from the system?`)) {
    try {
      const docId = item.documentId
      await $fetch(`${api}/students/${docId}`, { method: 'DELETE' })
      showNotification('Record deleted', 'warning')
      await fetchStudents()
    } catch (err) {
      showNotification('Delete failed', 'error')
    }
  }
}

const openDialog = () => {
  editedIndex.value = -1
  editedItem.value = { ...defaultItem }
  dialog.value = true
}

const editItem = (item) => {
  editedIndex.value = students.value.indexOf(item)
  editedItem.value = { ...item }
  dialog.value = true
}

const close = () => dialog.value = false

const showNotification = (text, color = 'success') => {
  snackbarText.value = text
  snackbarColor.value = color
  snackbar.value = true
}

onMounted(() => fetchStudents())
</script>

<style scoped>
/* Matching Dashboard's Gradient */
.bg-gradient-success { 
  background: linear-gradient(135deg, #065f46 0%, #10b981 100%) !important; 
}

.hover-scale:hover {
  transform: scale(1.2);
  transition: transform 0.2s ease;
}

.shadow-sm { box-shadow: 0 2px 4px rgba(0,0,0,0.05) !important; }
.shadow-lg { box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1) !important; }

/* Professional Table Header */
.custom-table :deep(thead) {
  background-color: #f8fafc !important;
}
.custom-table :deep(th) {
  font-weight: 800 !important;
  color: #1e293b !important;
  text-transform: uppercase;
  font-size: 0.7rem !important;
  letter-spacing: 1px;
}
</style>