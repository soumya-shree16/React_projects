import React from 'react'
import "./Section.css"

const Section = (props) => {
    console.log(props)
  return (
    <div className='section'>
        <div className='title'>
            <h1 className={props.data.title === "Popular Artist" ? " popular-artist-title" : "title"}>{props.data.title}</h1>
            <h3 className='show'>show all</h3>
        </div>
       <div className='songs'>
        {
            props.data.songs.map((song,index)=>(
                <div key={index}>
                    <img src={song.image}  className={props.isCircle ? "circle-img" : "normal-img"}/>
                    <h2 className='h2'>{song.songName}</h2>
                    <p className='para'>{song.description}</p>
                    
                </div>
            ))
        }
       </div>
    </div>
  )
}

export default Section