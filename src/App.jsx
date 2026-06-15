import React from 'react'
import './App'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout'
import Home from './Pages/Home'
import About from './Pages/About'
import Portfolio from './Pages/Portfolio'
import Contact from './Pages/Contact'
import Notfound from './Pages/Notfound'
 function App() {

const router =createBrowserRouter(  [{

path:"",element:<Layout/>,children:[
  {index:true,element:<Home/>},
  {path:'/About',element:<About/>},
 {path:'/Portofolio',element:<Portfolio/>},
   {path:'/Contact',element:<Contact/>},
{path:'*',element:<Notfound/>},

]
  }])


  return (
  
    <>
    
    <RouterProvider router={router}/>
    
    
    </>
  )
}
 export default App