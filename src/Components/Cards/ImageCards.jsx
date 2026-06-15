import React from 'react'

import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function ImageCards({project,view}) {

  return (
    <Card className={`h-100 ${view == 'grid'?'': 'flex-row-reverse align-items-center'}`}>
      <Card.Img variant="top" src={project.image}className={`object-fit-cover ${view=='grid'?'w-100':'w-50 h-100'}`} />
      <Card.Body>
        <Card.Title>{ project.title}</Card.Title>
        <Card.Text>
            {project.description}
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
  );
}

export default ImageCards;