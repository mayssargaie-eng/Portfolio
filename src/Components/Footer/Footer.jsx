import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { FaFacebookF, FaWhatsapp, FaInstagram, FaXTwitter } from "react-icons/fa6";
export default function Footer() {
  return (
    <footer className='text-white text-center'>
<div className='bg-custom p-3'>
 <Container>
      <Row>
        <Col md={4}>
      
        <h4>location</h4>
        <p>2215 john daniel drive</p>
        <p>clar, mo 65243</p>


        </Col>
         <Col md={4}>
      <h4>location</h4>
<ul className='d-flex gap-2 list-unstyled justify-content-center'>

  <li className='custom-icon'> <a href="https://facebook.com" target="_blank" rel="noreferrer" className='text-white'><FaFacebookF /></a> </li>
   <li className='custom-icon'> <a href="https://wa.me/" target="_blank" rel="noreferrer" className='text-white'><FaWhatsapp /></a> </li>
    <li className='custom-icon'> <a href="https://instagram.com" target="_blank" rel="noreferrer" className='text-white'><FaInstagram /></a> </li>
     <li className='custom-icon'> <a href="https://x.com" target="_blank" rel="noreferrer" className='text-white'><FaXTwitter /></a> </li>

</ul>

        </Col>
         <Col md={4}>
      
        <h4>ABOUT FREELANCER</h4>
        <p>freelancer is a free to use, bootstrap them reated <br />
        by route</p>
        


        </Col>
      </Row>
    </Container>

</div>

<p style={{backgroundColor:'#1A252F',paddding:'10px',margin:'0'}}>Copyright @ your website 2021</p>

    </footer>
  )
}
