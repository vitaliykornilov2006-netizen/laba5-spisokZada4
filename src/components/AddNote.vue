<template>
<div class="form">

<input
 v-model="task"
 placeholder="Новая задача"
 @keyup.enter="addTask"
/>

<button @click="addTask">
  Добавить
</button>

</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useNotesStore } from '../stores/notes'

const store = useNotesStore()

const task = ref('')

function addTask(){

 if(!task.value){
  return
 }

 store.addNote(task.value)

 task.value=''
}
</script>
