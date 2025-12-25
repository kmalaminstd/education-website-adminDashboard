import React, { useState, useEffect } from "react";
import { useContext } from "react";
import { Form, Button, Card, Row, Col } from "react-bootstrap";
import { FaPlus, FaTrashAlt } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { CourseContext } from "../contexts/Course.context";
import toast from "react-hot-toast/headless";

const EditCourse = () => {
  
  const {getSingleCourse, singleCourse, setSingleCourse, activeCourseCategories, updateCourseInfo} = useContext(CourseContext)
  
  const { id } = useParams()
  const navigate = useNavigate()
  
  useEffect(()=>{
    if(id){
      getSingleCourse(id)
    }
  },[id])
  // console.log(singleCourse)
  
  // Example prefilled course data (replace with API fetch)
  const initialData = {
    title: "Mastering React for Web Development",
    description:
      "A complete guide to building modern web apps using React, Hooks, and advanced concepts.",
    instructor: "John Doe",
    price: 199,
    status: "Active",
    image: null,
   
  };

  const [course, setCourse] = useState(initialData);



  const handleVideoChange = (moduleIndex, videoIndex, e) => {
    const updated = [...course.modules];
    updated[moduleIndex].videos[videoIndex][e.target.name] = e.target.value;
    setCourse({ ...course, modules: updated });
  };

  // Course info
  const handleChange = (e) => {
    setSingleCourse({
      ...singleCourse,
      [e.target.name] : e.target.value
    })
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    const { title, category_id, description, price, active } = singleCourse
    if(!title || !category_id || !description || !price ){
      toast.success('Invalid field')
    }
    // console.log(singleCourse)

    try{
      await updateCourseInfo(id, title, category_id, description, price, active)
      navigate('/courses')
    }catch(err){
      console.log(err)
      toast.error('Something went wrong')
    }
  };
  
  // console.log(singleCourse)
  
  if(!singleCourse){
    return (
      <h1>Loading...</h1>
    )
  }

  return (
    <div className="adminCourse_container">
      <Card className="adminCourse_card">
        <Card.Body>
          <h3>Edit Course</h3>
          <Form onSubmit={handleSubmit}>
            <Row>
              
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Course Title</Form.Label>
                  <Form.Control
                    type="text"
                    name="title"
                    value={singleCourse.title}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
              
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Course Category</Form.Label>
                  <Form.Select name="category_id" aria-label="Default select example" defaultValue={singleCourse.category_id} onChange={handleChange}>
                    {
                      activeCourseCategories?.result?.length > 0 && (
                        activeCourseCategories?.result.map((elm, i) => (
                          <option key={i+1} value={elm.id}>{elm.name}</option>
                        ))
                      )
                    }
                  </Form.Select>
                </Form.Group>
              </Col>

            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={singleCourse.description}
                onChange={handleChange}
              />
            </Form.Group>

            <Row>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Price</Form.Label>
                  <Form.Control
                    type="number"
                    name="price"
                    value={singleCourse.price}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    name="active"
                    value={singleCourse.active}
                    onChange={handleChange}
                  >
                    <option value={1}>Active</option>
                    <option value={0}>Inactive</option>
                  </Form.Select>
                </Form.Group>
              </Col>


            </Row>

            

            <Button type="submit" variant="success" className="mt-3 w-100">
              Save Changes
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default EditCourse;
