import { defineStore } from 'pinia'

interface Note {
 id: number
 text: string
 done: boolean
 createdAt: string
}

export const useNotesStore = defineStore('notes',{
 state:()=>({
   notes: [] as Note[]
 }),

 actions:{

  loadNotes(){
   const data = localStorage.getItem('notes')

   if(data){
    this.notes = JSON.parse(data)
   }
  },

  saveNotes(){
   localStorage.setItem(
    'notes',
    JSON.stringify(this.notes)
   )
  },

  addNote(text:string){

   this.notes.unshift({
     id: Date.now(),
     text: text,
     done:false,
     createdAt: new Date().toLocaleString()
   })

   this.saveNotes()
  },

  deleteNote(id:number){
   this.notes = this.notes.filter(
    note => note.id !== id
   )

   this.saveNotes()
  },

  toggleNote(id:number) {
    const note = this.notes.find(n => n.id === id)
    if (note) {
      note.done =!note.done
      this.saveNotes()
    }
  }

 }
})
