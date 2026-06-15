import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavLink } from 'react-router-dom';


function Navbarcomp() {
  return (
    <Navbar expand="lg" className="bg-custom navbar-dark p-2">
      <Container className='p-3'>
        <Navbar.Brand href="#home">frame work</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto gap-4">
            
           <NavLink className ={'text-white text-decoration-none p-2'}  to="">Home</NavLink>
            <NavLink className={'text-white text-decoration-none p-2'} to='/About'>About</NavLink>
            <NavLink className={'text-white text-decoration-none p-2'}  to='/Portofolio'>Portofolio</NavLink>
             <NavLink className={'text-white text-decoration-none p-2'} to='/Contact'>Contact</NavLink>
          
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navbarcomp;