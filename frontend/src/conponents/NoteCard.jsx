


import React, { useState } from 'react'
import styles from '../conponents/styles/NoteCard.module.css'
import { NoteContext } from '../context/NoteContext'
import styles2 from '../styles/createNote.module.css'
import { MdOutlineRemoveRedEye } from "react-icons/md";


function NoteCard({ note }) {

  // useContext (correct way)
  const { updateNote, deleteNote } = React.useContext(NoteContext);

  const [isEdit, setIsEdit] = useState(false);
  const [editData, setEditData] = useState({
    title: note.title,
    content: note.content
  });

  const [open, setOpen] = useState(false);

  // Update handler
  const handleUpdate = (e) => {
    e.stopPropagation();
    updateNote(editData, note._id);
    setIsEdit(false);
    setOpen(false);
  };
  
  const handleCancle=(e)=>{
      e.stopPropagation();
  
    setIsEdit(false);
    setOpen(false);
  }

  // Delete handler
  const handleDelete = (e) => {
    e.stopPropagation();
    deleteNote(note._id);
    setIsEdit(false);
  };

  return (
    <div className={styles.NoteCard_container} onClick={() => setOpen(!open)}>

      {isEdit ? (
        <div >
        <div className={styles2.createNote_card}>
          <input
            type="text"
            className={styles2.createNote_input}
            value={editData.title}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) =>
              setEditData({ ...editData, title: e.target.value })
              
            }
          />

          <textarea
           className={styles2.createNote_textarea}
            value={editData.content}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) =>
              setEditData({ ...editData, content: e.target.value })
            }
          />

           <div className={styles.button_part}>
          <button onClick={handleUpdate} >Save</button>
          <button onClick={handleCancle}>Cancel</button>

          </div>
          </div>
        </div>
      ) : (
        <div className={styles.NoteCard_content}>
          <div className={styles.NoteCard_header}>
            <p>✦ {note.createdBy}</p>
          </div>
              
          <div className={styles.NoteCard_title}>
            {note.title}      &nbsp;&nbsp;&nbsp;&nbsp;  
            &nbsp;&nbsp;&nbsp;&nbsp; 
            &nbsp;&nbsp;&nbsp;&nbsp; 
             <span style={{color:"silver",fontSize:"larger"}}><MdOutlineRemoveRedEye/></span>
          </div>

          {open && (
            <div className={styles.NoteCard_fullContent}>
              {note.content}
            </div>
          )}
        </div>
      )}

      {/* Buttons */}
      {!isEdit ?(
      <div className={styles.button_part}>
        <button onClick={(e) => { e.stopPropagation(); setIsEdit(true); }}>
          Edit
        </button>

        <button onClick={handleDelete}>
          Delete
        </button>
      </div>
      ):(<></>)}

    </div>
  );
}

export default NoteCard;
