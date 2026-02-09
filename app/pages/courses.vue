<template>
  <v-container class="py-10">
    <v-row class="mb-8" align="center">
      <v-col cols="12" md="7">
        <div class="d-flex align-center">
          <v-avatar color="blue-lighten-5" size="64" class="me-4 elevation-1 border">
            <v-icon color="primary" size="32">mdi-book-multiple</v-icon>
          </v-avatar>
          <div>
            <h1 class="text-h3 font-weight-black text-grey-darken-4 mb-1">Curriculum</h1>
            <p class="text-body-1 text-medium-emphasis font-weight-medium">Manage academic course offerings and descriptions</p>
          </div>
        </div>
      </v-col>
      
      <v-col cols="12" md="5" class="d-flex justify-md-end align-center">
        <v-text-field
          v-model="search"
          prepend-inner-icon="mdi-magnify"
          label="Search code or title..."
          variant="outlined"
          hide-details
          density="comfortable"
          rounded="xl"
          class="me-4 bg-white shadow-sm"
          style="max-width: 320px;"
        ></v-text-field>
        
        <v-btn 
          color="primary" 
          size="large"
          prepend-icon="mdi-plus-thick" 
          elevation="4"
          rounded="xl"
          class="text-none font-weight-bold px-6 bg-gradient-primary border-0"
          @click="openDialog"
        >
          Add Course
        </v-btn>
      </v-col>
    </v-row>

    <v-card elevation="2" rounded="xl" class="border-0 overflow-hidden shadow-lg">
      <div class="bg-gradient-primary py-1"></div>

      <v-data-table 
        :headers="headers" 
        :items="courses" 
        :search="search"
        :loading="loading"
        hover
        class="custom-table"
      >
        <template v-slot:item.Code="{ item }">
          <v-chip color="primary" variant="flat" size="small" class="font-weight-black px-4">
            {{ item.Code }}
          </v-chip>
        </template>

        <template v-slot:item.Title="{ item }">
          <span class="text-subtitle-2 font-weight-black text-grey-darken-4">{{ item.Title }}</span>
        </template>

        <template v-slot:item.DescriptionText="{ item }">
          <div class="py-4" style="max-width: 400px;">
            <p v-if="item.DescriptionText" class="text-body-2 text-medium-emphasis line-clamp-2 mb-0">
              {{ item.DescriptionText }}
            </p>
            <span v-else class="text-caption italic text-grey-lighten-2">No description available.</span>
          </div>
        </template>

        <template v-slot:item.actions="{ item }">
          <div class="d-flex justify-end">
            <v-btn icon="mdi-pencil-outline" variant="text" color="blue-darken-2" size="small" class="hover-scale me-1" @click="editItem(item)"></v-btn>
            <v-btn icon="mdi-trash-can-outline" variant="text" color="red-lighten-1" size="small" class="hover-scale" @click="deleteItem(item)"></v-btn>
          </div>
        </template>
      </v-data-table>
    </v-card>

    <v-dialog v-model="dialog" max-width="600px" persistent transition="scale-transition">
      <v-card rounded="xl" class="pa-2">
        <v-card-title class="pa-6 d-flex align-center">
          <v-avatar color="primary" variant="tonal" class="me-3" size="40">
            <v-icon>{{ editedIndex === -1 ? 'mdi-book-plus' : 'mdi-pencil' }}</v-icon>
          </v-avatar>
          <span class="text-h5 font-weight-black">{{ editedIndex === -1 ? 'New Course' : 'Edit Course' }}</span>
          <v-spacer></v-spacer>
          <v-btn icon="mdi-close" variant="text" size="small" @click="close"></v-btn>
        </v-card-title>

        <v-divider></v-divider>

        <v-card-text class="pa-8">
          <v-row>
            <v-col cols="12" sm="4">
              <v-label class="text-subtitle-2 mb-2 font-weight-bold">COURSE CODE</v-label>
              <v-text-field v-model="editedItem.Code" variant="outlined" density="comfortable" rounded="lg" color="primary"></v-text-field>
            </v-col>
            <v-col cols="12" sm="8">
              <v-label class="text-subtitle-2 mb-2 font-weight-bold">COURSE TITLE</v-label>
              <v-text-field v-model="editedItem.Title" variant="outlined" density="comfortable" rounded="lg" color="primary"></v-text-field>
            </v-col>
            <v-col cols="12">
              <v-label class="text-subtitle-2 mb-2 font-weight-bold">DESCRIPTION</v-label>
              <v-textarea v-model="editedItem.Description" variant="outlined" rounded="lg" rows="3" no-resize color="primary" placeholder="Enter course details..."></v-textarea>
            </v-col>
          </v-row>
        </v-card-text>

        <v-card-actions class="pa-6">
          <v-spacer></v-spacer>
          <v-btn variant="text" @click="close">Cancel</v-btn>
          <v-btn color="primary" variant="elevated" rounded="xl" class="px-10 font-weight-bold bg-gradient-primary" @click="save">
            {{ editedIndex === -1 ? 'Save Course' : 'Update Changes' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" :color="snackbarColor" rounded="pill" location="bottom center">
      <div class="text-center w-100 font-weight-bold">{{ snackbarText }}</div>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const config = useRuntimeConfig()
const api = config.public.apiBase

const courses = ref([])
const search = ref('')
const loading = ref(false)
const dialog = ref(false)
const snackbar = ref(false)
const snackbarText = ref('')
const snackbarColor = ref('success')
const editedIndex = ref(-1)

const editedItem = ref({ Title: '', Code: '', Description: '' })
const defaultItem = { Title: '', Code: '', Description: '' }

const headers = [
  { title: 'CODE', key: 'Code', align: 'start', width: '120px' },
  { title: 'COURSE TITLE', key: 'Title', align: 'start' },
  { title: 'DESCRIPTION', key: 'DescriptionText', sortable: false },
  { title: 'ACTIONS', key: 'actions', sortable: false, align: 'end', width: '120px' },
]

const fetchCourses = async () => {
  loading.value = true
  try {
    const response = await $fetch(`${api}/courses`)
    if (response?.data) {
      courses.value = response.data.map(item => {
        let cleanText = '';
        // FIX: Extract text from Strapi 5 Blocks format
        if (Array.isArray(item.Description)) {
          cleanText = item.Description.map(block => 
            block.children?.map(child => child.text).join('')
          ).join('\n');
        } else if (typeof item.Description === 'string') {
          cleanText = item.Description;
        }
        return { ...item, DescriptionText: cleanText }
      })
    }
  } catch (err) {
    showSnackbar('Failed to fetch data', 'error')
  } finally {
    loading.value = false
  }
}

const save = async () => {
  if (!editedItem.value.Title || !editedItem.value.Code) return showSnackbar('Fill up required fields', 'error')

  try {
    // FIX: Convert simple text to Strapi Blocks JSON format
    const formattedDescription = [
      {
        type: 'paragraph',
        children: [{ type: 'text', text: editedItem.value.Description || '' }]
      }
    ];

    const payload = { 
      data: { 
        Title: editedItem.value.Title,
        Code: editedItem.value.Code,
        Description: formattedDescription 
      } 
    }
    
    if (editedIndex.value > -1) {
      const docId = courses.value[editedIndex.value].documentId 
      await $fetch(`${api}/courses/${docId}`, { method: 'PUT', body: payload })
      showSnackbar('Course updated!')
    } else {
      await $fetch(`${api}/courses`, { method: 'POST', body: payload })
      showSnackbar('Course added!')
    }
    fetchCourses()
    close()
  } catch (err) {
    showSnackbar('Save failed. Check if field types match.', 'error')
  }
}

const deleteItem = async (item) => {
  if (confirm(`Delete ${item.Title}?`)) {
    try {
      await $fetch(`${api}/courses/${item.documentId}`, { method: 'DELETE' })
      showSnackbar('Deleted successfully', 'warning')
      fetchCourses()
    } catch (err) {
      showSnackbar('Delete failed', 'error')
    }
  }
}

const editItem = (item) => {
  editedIndex.value = courses.value.indexOf(item)
  // FIX: Make sure the text from the table is passed to the dialog textarea
  editedItem.value = { 
    Title: item.Title, 
    Code: item.Code, 
    Description: item.DescriptionText 
  }
  dialog.value = true
}

const openDialog = () => {
  editedIndex.value = -1
  editedItem.value = { ...defaultItem }
  dialog.value = true
}

const close = () => dialog.value = false
const showSnackbar = (text, color = 'success') => {
  snackbarText.value = text
  snackbarColor.value = color
  snackbar.value = true
}

onMounted(() => fetchCourses())
</script>

<style scoped>
.bg-gradient-primary { background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%) !important; }
.line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.hover-scale:hover { transform: scale(1.1); transition: 0.2s; }
.shadow-lg { box-shadow: 0 10px 20px rgba(0,0,0,0.05) !important; }
.custom-table :deep(th) {
  font-weight: 800 !important;
  color: #1e293b !important;
  text-transform: uppercase;
  font-size: 0.75rem !important;
}
</style>