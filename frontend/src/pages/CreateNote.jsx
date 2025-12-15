import React, { useContext, useEffect, useState } from 'react'
import { NoteContext} from '../context/NoteContext'
import styles from '../styles/createNote.module.css';
import {useNavigate} from 'react-router-dom'

function CreateNote() {
  const {createNote}=React.useContext(NoteContext);

  const navigate=useNavigate()

  const[isCreated,setIsCreated]=useState(false)
  const [form,setForm]=useState({
    createdBy:"",
    title:"",
    content:""
  })

  const handleChange=(e)=>{
    setForm({...form,[e.target.name]: e.target.value})
  }

  const handleSubmit= (e)=>{
    e.preventDefault()
     createNote(form);
    setForm({createdBy:"",title:"",content:""}) 
    setIsCreated(true)
  }


  useEffect(()=>{
    if(isCreated){
      navigate('/')
        window.location.reload();  // refresh page
    }
  },[isCreated,navigate])


  
  return (
   <>
   <form onSubmit={handleSubmit} >
   <div className={styles.main_container}>
   <div className={styles.createNote_card}>
     <input className={styles.createNote_input}
      type="text" 
     placeholder='enter auther name' 
     name='createdBy'
     value={form.createdBy}
     onChange={handleChange}/>



    <input className={styles.createNote_input}
     type="text" 
     placeholder='enter your note title'
     name='title'
     value={form.title}
    onChange={handleChange}/>



    <textarea className={styles.createNote_textarea} 
    placeholder='your notes' 
    name='content'
    value={form.content}
    onChange={handleChange}></textarea>
    <button className={styles.createNote_btn} type='submit'>create</button>
   </div>
   </div>
   </form>
   </>
  )
}

export default CreateNote



