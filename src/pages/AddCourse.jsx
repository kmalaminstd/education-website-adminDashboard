import React, { useContext, useState } from "react";
import { Form, Button, Card, Row, Col } from "react-bootstrap";
import { FaPlus, FaTrash } from "react-icons/fa";
import { CourseContext } from "../contexts/Course.context";
import { InstructContext } from "../contexts/Instructor.context";
import { useNavigate } from "react-router-dom";


const AddCourse = () => {

  const { activeCourseCategories, uploadCourseImage, addCourse } = useContext(CourseContext)
  const { activeInstructors } = useContext(InstructContext)

  // console.log(activeCourseCategories);
  

  const [course, setCourse] = useState({
    title: "",
    description: "",
    instructor_id: "",
    price: "",
    active: 1,
    category_id: "",
    modules: [],
  });
  
  const navigate = useNavigate()

  const handleAddModule = () => {
    setCourse({
      ...course,
      modules: [...course.modules, { title: "", videos: [] }],
    });
  };

  const handleAddVideo = (moduleIndex) => {
    const updatedModules = [...course.modules];
    updatedModules[moduleIndex].videos.push({ title: "", url: "", position: Number(moduleIndex) + 1});
    setCourse({ ...course, modules: updatedModules });
  };

  const handleRemoveModule = (index) => {
    const updated = course.modules.filter((_, i) => i !== index);
    setCourse({ ...course, modules: updated });
  };

  const handleRemoveVideo = (moduleIndex, videoIndex) => {
    const updatedModules = [...course.modules];
    updatedModules[moduleIndex].videos.splice(videoIndex, 1);
    setCourse({ ...course, modules: updatedModules });
  };

  const handleCourseChange = (e) => {
    const { name, value } = e.target;
    setCourse({ ...course, [name]: value });
  };

  const handleImageChange = (e) => {
    uploadCourseImage(e.target.files[0])
  };

  const handleModuleChange = (index, e) => {
    const updatedModules = [...course.modules];
    updatedModules[index].title = e.target.value;
    updatedModules[index].position = index + 1;
    setCourse({ ...course, modules: updatedModules });
  };

  const handleVideoChange = (moduleIndex, videoIndex, e) => {
    const updatedModules = [...course.modules];
    updatedModules[moduleIndex].videos[videoIndex][e.target.name] = e.target.value;
    setCourse({ ...course, modules: updatedModules });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const data = await addCourse(course);
      if(data.status){
        navigate('/courses')
      }
    }catch(err){
      console.error(err);
    }
  };

  return (
    <div className="adminCourse_container">
      <Card className="adminCourse_card">
        <Card.Body>
          <h3>Add New Course</h3>
          <Form onSubmit={handleSubmit} encType="multipart/form-data">
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Course Title</Form.Label>
                  <Form.Control
                    type="text"
                    name="title"
                    placeholder="Enter course title"
                    value={course.title}
                    onChange={handleCourseChange}
                    
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Instructor</Form.Label>
                  <Form.Select aria-label="Default select example" name="instructor_id" onChange={handleCourseChange}>
                        <option value="">Open this select menu</option>
                        {
                          activeInstructors?.length > 0 && (
                            activeInstructors.map(elm => 
                              <option key={elm.name} value={elm.id}>{ elm.name }</option>
                            )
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
                placeholder="Enter course description"
                value={course.description}
                onChange={handleCourseChange}
              />
            </Form.Group>

            <Row>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Price (USD)</Form.Label>
                  <Form.Control
                    type="number"
                    name="price"
                    placeholder="Enter price"
                    value={course.price}
                    onChange={handleCourseChange}
                  />
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    name="active"
                    value={course.active}
                    onChange={handleCourseChange}
                  >
                    <option value="1">Active</option>
                    <option value="0">Inactive</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Course Image</Form.Label>
                  <Form.Control
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Category</Form.Label>
                  <Form.Select
                    name="category_id"
                    value={course.category}
                    onChange={handleCourseChange}
                  >
                    <option value="">Open this select menu</option>
                    {
                      activeCourseCategories?.result.map(cat => (
                        <option key={cat.name} value={cat.id}>{cat.name}</option>
                      ))
                    }
                  </Form.Select>
                </Form.Group>
              </Col>
            
            </Row>
            {/* Modules */}
            <div className="adminCourse_moduleSection">
              <div className="adminCourse_moduleHeader">
                <h5>Modules</h5>
                <Button size="sm" variant="primary" onClick={handleAddModule}>
                  <FaPlus /> Add Module
                </Button>
              </div>

              {course.modules.map((mod, i) => (
                <Card key={i} className="adminCourse_moduleCard">
                  <Card.Body>
                    <div className="adminCourse_moduleTop">
                      <Form.Control
                        type="text"
                        placeholder="Module title"
                        value={mod.title}
                        onChange={(e) => handleModuleChange(i, e)}
                        
                      />
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => handleRemoveModule(i)}
                      >
                        <FaTrash />
                      </Button>
                    </div>

                    {/* Videos inside module */}
                    <div className="adminCourse_videoList">
                      {mod.videos.map((vid, j) => (
                        <div key={j} className="adminCourse_videoItem">
                          <Form.Control
                            type="text"
                            name="title"
                            placeholder="Video title"
                            value={vid.title}
                            onChange={(e) => handleVideoChange(i, j, e)}
                            
                          />
                          <Form.Control
                            type="url"
                            name="url"
                            placeholder="Video URL"
                            value={vid.url}
                            onChange={(e) => handleVideoChange(i, j, e)}
                            
                          />
                          <Button
                            size="sm"
                            variant="outline-danger"
                            onClick={() => handleRemoveVideo(i, j)}
                          >
                            <FaTrash />
                          </Button>
                        </div>
                      ))}
                      <Button
                        size="sm"
                        variant="outline-primary"
                        onClick={() => handleAddVideo(i)}
                      >
                        <FaPlus /> Add Video
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              ))}
            </div>

            <Button variant="success" type="submit" className="mt-3 w-100">
              Save Course
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default AddCourse;
