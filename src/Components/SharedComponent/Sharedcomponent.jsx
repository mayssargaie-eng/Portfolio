import React from 'react'

import { FaStar } from 'react-icons/fa';

export default function Sharedcomponent({bgcolor,color}) {
  return (
    <div className='d-flex justify-content-center align-items-center gap-3'>

<div style={{backgroundColor:bgcolor,height:'2px',width:'100px'}}></div>

<FaStar size={25} style={{color:color}} />

<div style={{backgroundColor:bgcolor,height:'2px',width:'100px'}}></div>
    </div>
  )
}
