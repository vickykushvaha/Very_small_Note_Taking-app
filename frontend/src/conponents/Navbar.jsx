import React from 'react'
import styles from '../conponents/styles/component.module.css'
import { IoBookOutline } from "react-icons/io5";
import { Link } from "react-router-dom";



function Navbar() {
  return (
    <div className={styles.navbar}>

      <div className={styles.navabr_left}>
        <IoBookOutline style={{ color: "blue", fontSize: "30px",marginRight:"9px" }} />
          <Link to="/" style={{textDecoration:"none",color:'white'}}>NoteKeepar</Link>
      </div>

      <div className={styles.navabr_right}>

        <div className={styles.navabr_right_child1}>
          <Link to="/" style={{textDecoration:"none",color:'white'}}>Home</Link>
        </div>

        <div className={styles.navabr_right_child2}>
           <Link to="/create" style={{textDecoration:"none",color:'yellow'}}>Create Note</Link>
         </div>

      </div>
      
    </div>
  )
}

export default Navbar
