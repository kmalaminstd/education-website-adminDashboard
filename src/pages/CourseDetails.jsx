import { useContext, useState } from "react";
import { Card, Button, Badge, Table, Form } from "react-bootstrap";
import { FaEdit, FaTrashAlt, FaPlayCircle } from "react-icons/fa";
import { CourseContext } from "../contexts/Course.context";
import { useEffect } from "react";
import { useParams } from "react-router-dom";


const CourseDetails = () => {
  
  const {getSingleCourse, singleCourse, changeCourseImage, deleteCourse} = useContext(CourseContext)
  const [imageFile, setImageFile] = useState(null)
  
  const {id} = useParams();
  
  useEffect(()=>{
    getSingleCourse(id)
  },[id])
  
  const handleCourseImageChange = (e) => {
    setImageFile(e.target.files[0])
    changeCourseImage(id, e.target.files[0])
  }
  
  // console.log(singleCourse)
  

  return (
    <div className="adminCourseDetails_container">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
        <h3 className="fw-bold text-secondary">Course Details</h3>
        <div>
          <Button variant="primary" className="me-2">
            <FaEdit className="me-1" /> Edit
          </Button>
          <Button variant="danger" onClick={()=>deleteCourse(id)}>
            <FaTrashAlt className="me-1" /> Delete
          </Button>
        </div>
      </div>

      {/* Course Info Card */}
      <Card className="mb-4 border-0 shadow-sm">
        <div className="row g-0">
          <div className="col-md-4">
            <img
              src={singleCourse?.image}
              alt={singleCourse?.title}
              className="img-fluid rounded-start adminCourseDetails_image"
            />
            <div className="text-center mt-3">
              <Form.Label className="border border-1 rounded-1 px-4 py-1 bg-primary text-white" htmlFor="c_imd_change" style={{cursor: 'pointer'}}>Change Image</Form.Label>
              <input type="file" onChange={handleCourseImageChange} accept="image/*" id="c_imd_change" name="course_image" hidden/>
            </div>
          </div>
          <div className="col-md-8">
            <Card.Body>
              <Card.Title className="fw-bold fs-4 text-dark mb-2">
                {singleCourse?.title}
              </Card.Title>
              <Card.Text className="text-muted">{singleCourse?.description}</Card.Text>

              <div className="row mt-3">
                <div className="col-6 col-md-4 mb-2">
                  <strong>Category:</strong> {singleCourse?.category_name}
                </div>
                <div className="col-6 col-md-4 mb-2">
                  <strong>Level:</strong> {singleCourse?.level || "N/A"}
                </div>
                <div className="col-6 col-md-4 mb-2">
                  <strong>Duration:</strong> {singleCourse?.duration || "N/A"}
                </div>
                <div className="col-6 col-md-4 mb-2">
                  <strong>Price:</strong> $ {singleCourse?.price}
                </div>
                <div className="col-6 col-md-4 mb-2">
                  <strong>Created:</strong> {singleCourse?.created_at}
                </div>
                <div className="col-6 col-md-4 mb-2">
                  <strong>Status:</strong>{" "}
                  <Badge bg={singleCourse?.active ? "success" : "secondary"}>
                    {singleCourse?.active ? "Active" : "Inactive"}
                  </Badge>
                </div>
                <div className="col-12 mb-2">
                  <strong>Instructor:</strong> {singleCourse?.instructor_name}
                </div>
              </div>
            </Card.Body>
          </div>
        </div>
      </Card>

      {/* Modules Section */}
      <h5 className="fw-bold text-secondary mb-3">Course Modules</h5>
      {singleCourse?.modules.map((mod) => (
        <Card className="mb-4 border-0 shadow-sm" key={mod.id}>
          <Card.Header className="bg-light fw-semibold fs-6">
            {mod.title}
          </Card.Header>
          <Card.Body className="p-0">
            <Table responsive hover className="m-0">
              <thead className="table-secondary">
                <tr>
                  <th style={{ width: "10%" }}>#</th>
                  <th>Video Title</th>
                  <th>Duration</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {mod.videos.map((video, index) => (
                  <tr key={video.id}>
                    <td>{index + 1}</td>
                    <td>{video.title}</td>
                    <td>{video.duration}</td>
                    <td>
                      <Button
                        size="sm"
                        variant="outline-primary"
                        className="me-2"
                      >
                        <FaPlayCircle className="me-1" /> View
                      </Button>
                      <Button
                        size="sm"
                        variant="outline-danger"
                      >
                        <FaTrashAlt className="me-1" /> Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
};

export default CourseDetails;
