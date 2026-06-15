import React from 'react'
import Navbarcomp from '../Navbar/Navbar'
import { Outlet, useLocation } from 'react-router-dom';
import Footer from '../Footer/Footer';



export default function Layout() {


let location= useLocation();

let bgComponent ={


'/':'#1ABC9C',

'/About':'#1ABC9C',

'/Porfolio':'#fff',

'/contact':'#fff',

}

let bgcolor =bgComponent[location.pathname];





  return (
   <div className='d-flex flex-column justify-content-between min-vh-100'>
   <Navbarcomp/>

   <div className='flex-grow-1' style={{backgroundColor:bgcolor}}>
    
  
    <Outlet/>
    
    </div>
   <Footer/>
   </div>
  )
}
