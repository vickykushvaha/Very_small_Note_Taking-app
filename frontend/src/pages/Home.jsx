
import React, { useContext } from 'react'
import styles from '../styles/home.module.css'

import {NoteContext}  from '../context/NoteContext'
import NoteCard from '../conponents/NoteCard';


function Home() {
const {notes,loading}=useContext(NoteContext)
console.log(notes);



if(loading){
  return(
    <div className={styles.main_components}><p>Loading....</p></div>
  )
}

if(notes.lenght ===0){
  return(
   <div className={styles.main_components}><h1>NO ANY POSTS </h1></div>
  )
}


 return (
  <div className={styles.main_components}>
     
    <div className={styles.hero_section}>
      {notes.map((note) => (
        <NoteCard key={note._id} note={note} />
      ))}
    </div>
  </div>
);


}

export default Home
