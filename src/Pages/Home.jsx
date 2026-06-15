import React from 'react'
import Sharedcomponent from '../Components/SharedComponent/Sharedcomponent'
import avatar from '../assets/avatar-1.jpeg'

export default function Home() {
  return (
  <div className='d-flex flex-column justify-content-center align-items-center text-white'>
  

  <img src={avatar} alt="" className='rounded-circle' style={{ width: '150px', height: '150px', objectFit: 'cover' }}/>

<h1>FRAME WORK</h1>

  <Sharedcomponent bgcolor='white' color='white'/>
  <p>Graphic Artist - web Designer - lllustrator</p>
  
  

  </div>
  )
}
