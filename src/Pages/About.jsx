import React from 'react'
import Sharedcomponent from '../Components/SharedComponent/Sharedcomponent';
import  Container  from 'react-bootstrap/Container';
import  Col from 'react-bootstrap/Col';
import  Row  from 'react-bootstrap/Row';


export default function About() {
  return (
    <>
    <div className='text-white pt-5 mt-5'>
    <h2 className='text-center text-uppercase'>about component</h2>
      <Sharedcomponent bgcolor='white' color='white'/>

    <Container>

<Row>
<Col md={6}>
<p>
  Freelancer is a free bootstrap theme created by Route. The
   download includes the complete source files including HTML, CSS,
    and JavaScript as well as optional SASS stylesheets for easy 
    customization.
    </p>

</Col>
<Col md={6}>
<p>Freelancer is a free bootstrap theme created by Route. The
   download includes the complete source files including HTML, CSS,
    and JavaScript as well as optional SASS stylesheets for easy 
    customization.
    </p>

</Col>
</Row>
    </Container>
      </div>
       </>
  );
}
