import { createContext, useEffect, useState } from "react";
import BACKEND_URL from '../api/api.js'


export const NoteContext=createContext();



export const NoteProvider=({children})=> {
    const[loading,setLoading]=useState(false);
    const[notes,setNotes]=useState([]);

  //   // get all notes
    const getNotes=async()=>{
      
      setLoading(true);
      try{
        let response=await BACKEND_URL.get('/all_note')
        setNotes(response.data.notes)

      }catch(error){
        console.log(error);
        
      }finally{
      setLoading(false)
    }

    }
    

    useEffect(()=>{
      getNotes()
    },[])



  //   //create note ///////////////////
    const createNote=async(note)=>{
    
    try{
    const response=await BACKEND_URL.post('/create_note',note);
    setNotes(response.data)
  }catch(error){
    console.log(error);
    
  }
}


  //   // updatenotes
    const updateNote=async(updateNote,id)=>{
      // setLoading(true);
      try{
        const response=await BACKEND_URL.put(`/update_note/${id}`,updateNote)
        setNotes(notes.map((note)=>(note._id ===id ? response.data :note)))

      }catch(error){
             console.log(error);
             
      }
      
    };


  //   // delete note
    const deleteNote=async(id)=>{
      await BACKEND_URL.delete(`/delete_note/${id}`)
      setNotes(notes.filter((note)=>(note._id !==id)))
    };
  

  return (
    <NoteContext.Provider value={{notes,loading,createNote,updateNote,deleteNote}}>
   {children}
    </NoteContext.Provider>
  )
}


