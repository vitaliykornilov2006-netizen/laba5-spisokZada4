<script setup lang="ts">
import {ref, computed, onMounted} from 'vue'

import {useNotesStore} from '../stores/notes'

const store = useNotesStore()

onMounted(()=>{
 store.loadNotes()
})

const searchText = ref('')
const searchDate = ref('')
const filterStatus = ref('all')

const doneCount = computed(()=>{
 return store.notes.filter(
  n=>n.done
 ).length
})

const filteredNotes = computed(() => {

 return store.notes.filter(note => {

   const searchMatch =
     note.text
       .toLowerCase()
       .includes(
         searchText.value.toLowerCase()
       )

   const dateMatch =
      note.createdAt.includes(
        searchDate.value
      )

   let statusMatch = true

   if(filterStatus.value === 'active'){
      statusMatch = !note.done
   }

   if(filterStatus.value === 'done'){
      statusMatch = note.done
   }

   return searchMatch &&
          dateMatch &&
          statusMatch

 })
})

function removeTask(id:number){
 store.deleteNote(id)
}
</script>

<template>
<div>

  <p>
    Всего задач: {{ store.notes.length }}
    <br>Выполнено: {{ doneCount }}
  </p>

  <input v-model="searchText" placeholder="Поиск задачи"/>

  <input v-model="searchDate" placeholder="Поиск по дате"/>

  <select v-model="filterStatus">
  <option value="all">
    Все задачи
  </option>

  <option value="active">
    Активные
  </option>

  <option value="done">
    Выполненные
  </option>
</select>
  <div class="note" v-for="note in filteredNotes" :key="note.id">

  <input type="checkbox" :checked="note.done" @change="store.toggleNote(note.id)"/>

  <span :class="{done:note.done}">
    {{ note.text }}
  </span>
  <br>

  <small>
    {{ note.createdAt }}
  </small>

  <br>

  <button @click="removeTask(note.id)">
    Удалить
  </button>
</div>

</div>
</template>





<style scoped>
.note{

  color: black;
  background: white;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 8px;
}

.done{
  text-decoration: line-through;
  opacity: 0.5;
}

input{
  margin-bottom: 10px;
}

</style>
