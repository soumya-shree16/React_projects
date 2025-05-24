import React from 'react'
import "./Footer.css"

const Footer = () => {
    
    
  return (
    <div className='footer'>
       <div className='lis'>
        <h3>company</h3>
        <li>About</li>
        <li>jobs</li>
        <li>For the record</li>
       </div>
       <div className='lis'>
        <h3>Communities</h3>
        <li>For Artist</li>
        <li>Developers</li>
        <li>Advertising</li>
        <li>investors</li>
        <li>Vendors</li>
       </div>
       <div className='lis'>
        <h3>Useful links</h3>
        <li>Support</li>
        <li>free Mobile App</li>
        <li>Popular By Country</li>
       </div>
       <div className='lis'>
        <h3>Spotify Plans</h3>
        <li>Premium Individual</li>
        <li>Premium Duo</li>
        <li>Premium family</li>
        <li>premium student</li>
        <li>Spotify Free</li>
       </div>
       <div className='icon'>
        <span><img className="insta"src='https://static.vecteezy.com/system/resources/previews/018/930/473/original/instagram-logo-instagram-icon-transparent-free-png.png'/></span>
        <span><img className='twitter' src='https://static.vecteezy.com/system/resources/previews/018/930/571/original/twitter-logo-twitter-icon-transparent-free-free-png.png'/></span>
        <span><img className="face"src='https://freepnglogo.com/images/all_img/1730342312_facebook-icon-png.png'/></span>
       </div>
    </div>
  )
}

export default Footer