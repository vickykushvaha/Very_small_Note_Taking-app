import React from 'react'
import styles from '../conponents/styles/component.module.css'
import { FaCopyright } from "react-icons/fa";


function Footer() {
  return (
    <div>
      <div className={styles.footer}>
        <div className={styles.footer_main}>
          <FaCopyright/> &nbsp;
          <p>  2025 <span>NoteKeepar</span>. All right reserved</p>
        </div>
      </div>
    </div>
  )
}

export default Footer
