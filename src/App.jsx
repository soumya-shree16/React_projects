import { useState } from 'react'
import './App.css'
import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Sticky from './components/Sticky'

function App() {


  return (
    <div className='app'>
     <Navbar/>
     <div className='container'>
     <div className='left'><Sidebar/></div>
     <div className='right'><Hero/></div>
    
     </div>
     <Sticky/>
    <Footer/>
        
    </div>
  )
}

export default App
