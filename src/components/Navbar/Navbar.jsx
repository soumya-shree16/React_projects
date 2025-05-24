import React from 'react'
import "./Navbar.css"
import home from "../../assets/home.jpg"
import social from "../../assets/social.png"




const Navbar = () => {
  return (
    <div className='nav'>
        <div className='logo'>
             <img  className="img"src={social}/>
             <img className="home "src={home}/>
        <div>
          <input className='input' placeholder='search here'></input>
        </div>
        <div className='list'>
            <li id='pre'>Premium</li>
            <li id='su'>Support</li>
            <li id='do'>Download</li>
            <li>|</li>
             <img  id="down"src='https://www.shutterstock.com/shutterstock/photos/1259028088/display_1500/stock-vector-download-arrow-icon-upload-vector-sign-eps-flat-symbol-round-icon-design-1259028088.jpg'/> 
            <li id='install'>InstallApp</li>
            <li id='sign'>Signup</li>
        </div>
        <div>
            <button className='btn'>Log in</button>
            </div>                      0
        </div>
        


    </div>
  )
}

export default Navbar