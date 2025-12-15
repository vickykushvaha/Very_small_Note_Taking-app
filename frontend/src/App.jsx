import React from 'react'
import Home from './pages/Home'
import {Routes, Route} from 'react-router-dom'
import Navbar from './conponents/Navbar'
import Footer from './conponents/Footer'
import CreateNote from './pages/CreateNote'


function App() {
  return (
    < >
    <Navbar/> 
    {/* <Router> */}
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/create' element={<CreateNote/>}/>
      </Routes>
    {/* </Router> */}
    <Footer/>
    </>
  )
}

export default App
