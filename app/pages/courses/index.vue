<template>
  <div>
    <h1 class="text-h4 mb-4">Course Management</h1>
    
    <v-btn color="primary" class="mb-4" @click="openDialog">
      Add New Course
    </v-btn>

    <v-data-table
      :headers="headers"
      :items="courses"
      class="elevation-1"
    >
      <template v-slot:item.actions="{ item }">
        <v-icon size="small" class="me-2" @click="editItem(item)">mdi-pencil</v-icon>
        <v-icon size="small" @click="deleteItem(item.id)">mdi-delete</v-icon>
      </template>
    </v-data-table>

    <v-dialog v-model="dialog" max-width="500px">
      <v-card>
        <v-card-title>
          <span class="text-h5">{{ formTitle }}</span>
        </v-card-title>
        <v-card-text>
          <v-container>
            <v-row>
              <v-col cols="12">
                <v-text-field v-model="editedItem.Title" label="Course Title"></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field v-model="editedItem.Code" label="Course Code"></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-textarea v-model="editedItem.Description" label="Description"></v-textarea>
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue-darken-1" variant="text" @click="close">Cancel</v-btn>
          <v-btn color="blue-darken-1" variant="text" @click="save">Save</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
const config = useRuntimeConfig()
const api = config.public.apiBase

// State
const courses = ref([])
const dialog = ref(false)
const editedIndex = ref(-1)
const editedItem = ref({ Title: '', Code: '', Description: '' })
const defaultItem = { Title: '', Code: '', Description: '' }

// Table Headers
const headers = [
  { title: 'ID', key: 'id' },
  { title: 'Title', key: 'attributes.Title' },
  { title: 'Code', key: 'attributes.Code' },
  { title: 'Actions', key: 'actions', sortable: false },
]

// Computed for Dialog Title
const formTitle = computed(() => {
  return editedIndex.value === -1 ? 'New Course' : 'Edit Course'
})

// --- CRUD OPERATIONS ---

// 1. READ (Get All)
const fetchCourses = async () => {
  try {
    const { data, error } = await useFetch(`${api}/courses`)
    if (data.value) {
      // Strapi returns { data: [ { id: 1, attributes: {...} } ] }
      courses.value = data.value.data 
    }
  } catch (e) {
    console.error(e)
  }
}

// 2. CREATE & UPDATE
const save = async () => {
  if (editedIndex.value > -1) {
    // Update existing (PUT)
    const id = courses.value[editedIndex.value].id
    await useFetch(`${api}/courses/${id}`, {
      method: 'PUT',
      body: { data: editedItem.value }
    })
  } else {
    // Create new (POST)
    await useFetch(`${api}/courses`, {
      method: 'POST',
      body: { data: editedItem.value }
    })
  }
  close()
  await fetchCourses() // Refresh list
}

// 3. DELETE
const deleteItem = async (id) => {
  if (confirm('Are you sure you want to delete this course?')) {
    await useFetch(`${api}/courses/${id}`, { method: 'DELETE' })
    await fetchCourses()
  }
}

// Helper methods
const editItem = (item) => {
  editedIndex.value = courses.value.indexOf(item)
  // Clone the attributes so we don't edit the table directly
  editedItem.value = { ...item.attributes } 
  dialog.value = true
}

const openDialog = () => {
  editedIndex.value = -1
  editedItem.value = { ...defaultItem }
  dialog.value = true
}

const close = () => {
  dialog.value = false
}

// Initial Load
onMounted(() => {
  fetchCourses()
})
</script>