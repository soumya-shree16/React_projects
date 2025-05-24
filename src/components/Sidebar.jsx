import React from 'react'
import add from "../assets/add.png"
import "./Sidebar.css" 

const Sidebar = () => {
  return (
    <div className='side'>
        <div className='first'>
            <h3 id='h3'>Your library</h3>
            <img className="add" src={add}/>
        </div>
        <div className='second'>
            <h2 id='h2'>Create your first playlist</h2>
            <p id='para'>it's easy we will help you </p>
            <button id='btn'>Create Playlist</button>
        </div>
        <div className='third'>
            <h2 id='h2'>Let's find some podcasts to follow</h2>
            <p id='para'>We'll keep you updated on new episodes </p>
            <button id='btn'>Browsr podcasts</button>
        </div>
        <div className='li'>
          <div>
          <li>Safety&privacycenter</li>
          <li>Privacy Policy</li>
          <div>
          <li>Cookies</li>
          <li>Cookies</li>
          </div>
          </div>
           <div>
          <li>Cookies</li>
          <li>About ads</li>
          <li>Acessibility</li>
          {/* <li>Cookies</li> */}
          </div>
        </div>
        <div className='english'>
          <button id='en'>English</button>
        </div>
    </div>
  )
}

export default Sidebar