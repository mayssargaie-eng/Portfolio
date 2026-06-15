import React from 'react'

export default function FilterationBtn({filter,categories,setFilter}) {
  return (
    <div className='d-flex justify-content-center gap-3'>
{categories.map((category)=>{
return (



   <button className={`px-3 py-2 rounded ${filter === category ? 'active text-white' : ''}`} onClick={() => setFilter(category)}>

        {category} </button>
    
   
)


})}
    </div>
  )
}
