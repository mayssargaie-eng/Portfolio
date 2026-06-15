import React, { useState } from 'react';
import Sharedcomponent from '../Components/SharedComponent/Sharedcomponent';
import projects from '../Data/Projects.json';
import ImageCards from '../Components/Cards/ImageCards';
import Container from 'react-bootstrap/Container';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import FilterationBtn from '../Components/Filteration/FilterationBtn';
import { IoGrid } from "react-icons/io5";
import { CiBoxList } from "react-icons/ci";

export default function Portofolio() {
  const [filter, setfilter] = useState('all')
  const [searchTerm, setsearchTerm] = useState('')
  const [view, setview] = useState('grid')

  const filterProject = projects.filter((project) => {
    return filter == 'all' || project.category == filter
  }).filter((project) => {
    return project.title.toLowerCase().includes(searchTerm.toLowerCase())
  })

  const categories = ['all', ...new Set(projects.map((project) => {
    return project.category
  }))]

  return (
    <>
      <h2 className='text-center mt-3 text-capitalize'>Portfolio</h2>
      <Sharedcomponent bgcolor='#2C3E50' color='#2C3E50' />
      <input
        type="text"
        className='form-control w-50 mx-auto my-3'
        placeholder='search'
        value={searchTerm}
        onChange={(e) => setsearchTerm(e.target.value)}
      />
      <div className='d-flex justify-content-between align-items-center container'>
        <FilterationBtn categories={categories} filter={filter} setfilter={setfilter} />
        <div className='d-flex gap-2'>
          <div className={`p-2 rounded ${view == 'grid' ? 'bg-dark text-white' : ''}`} onClick={() => setview('grid')}>
            <IoGrid size={25} />
          </div>
          <div className={`p-2 rounded ${view == 'list' ? 'bg-dark text-white' : ''}`} onClick={() => setview('list')}>
            <CiBoxList size={25} />
          </div>
        </div>
      </div>

      <Container className='py-5'>
        <Row className='g-3'>
          {filterProject.map((project) => {
            return (
              <Col md={view == 'grid' ? 4 : 12} key={project.id} className={view == 'grid' ? 'h-100' : 'h-400'}>
                <ImageCards project={project} view={view} />
              </Col>
            )
          })}
        </Row>
      </Container>
    </>
  )
}