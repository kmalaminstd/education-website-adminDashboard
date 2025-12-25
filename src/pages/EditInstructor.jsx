import { useContext } from "react";
import { useState, useEffect } from "react";
import { Card, Form, Button, Row, Col } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { InstructContext } from "../contexts/Instructor.context";

const EditInstructor = () => {
  
  const { id } = useParams();
  const {instructorDetails, instructor, instructorErr, setInstructor, changeInstructorImage, updateInstructorInformation} = useContext(InstructContext)
  const [imageFile, setImageFile] = useState(null)
  const [imageUploadLoading, setImageUploading] = useState(false)
  const [uploadLoading, setUploadLoading] = useState(false)
  
  const navigate = useNavigate()
  
  useEffect(()=>{
    if(id){
      instructorDetails(id)
      
      if(instructorErr){
        navigate('/all-instructor')
      }
    }
  },[id])
  

  const [isChanged, setIsChanged] = useState(false);

  const handleChange = (e) => {
    setInstructor({
      ...instructor, [e.target.name] : e.target.value
    })
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    console.log(instructor)
    
    try{
      setUploadLoading(true)
      
      const data = await updateInstructorInformation(id, instructor)
      if(data.status){
        navigate('/all-instructors')
      }
    }catch(err){
      console.log(err)
    }finally{
      setUploadLoading(false)
    }
    
  };
  
  const handleImageSubmit = async (e) => {
    e.preventDefault()
    
    if(!imageFile){
      toast.error("Please select a image first")
    }
    
    try{
      setImageUploading(true)
      await changeInstructorImage(imageFile, id)
    }catch(err){
      console.log(err)
    }finally{
      setImageUploading(false)
    }
  }
  

  return (
    <div className="adminInstructor_container p-3">
      
      
      <Card className="adminInstructor_card shadow-sm p-4">
        <h3 className="mb-4">Edit Instructor</h3>
        
        <Card className="mx-auto border-0 mb-5">
          
          <img style={{ borderRadius: "50%",  objectFit: "cover"}} height="200" width="200" src={instructor?.image} />
          
          <Form className="d-flex flex-column gap-2 mt-2" onSubmit={handleImageSubmit}>
            <input type="file" accept="image/*" onChange={(e)=>setImageFile(e.target.files[0])} />
            <Button type="submit" disabled={`${imageUploadLoading} ?? false`}>{imageUploadLoading ? "Loading" : "Chnage Image"}</Button>
          </Form>
        </Card>
        
        
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={instructor?.name}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={instructor?.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  type="text"
                  name="phone"
                  value={instructor?.phone}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Designation</Form.Label>
                <Form.Control
                  type="text"
                  name="designation"
                  value={instructor?.designation}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Qualification</Form.Label>
                <Form.Control
                  type="text"
                  name="qualification"
                  value={instructor?.qualification}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Expertise</Form.Label>
                <Form.Control
                  type="text"
                  name="expertise"
                  value={instructor?.expertise}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Experience (years)</Form.Label>
                <Form.Control
                  type="number"
                  name="experience_years"
                  value={instructor?.experience_years}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Status</Form.Label>
                <Form.Select
                  name="active"
                  value={instructor?.active}
                  onChange={handleChange}
                >
                  <option value="1">Active</option>
                  <option value="0">Inactive</option>
                </Form.Select>
              </Form.Group>

              
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Bio</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="bio"
              value={instructor?.bio}
              onChange={handleChange}
            />
          </Form.Group>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>LinkedIn</Form.Label>
                <Form.Control
                  type="text"
                  name="linkedin"
                  value={instructor?.linkedin}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Facebook</Form.Label>
                <Form.Control
                  type="text"
                  name="facebook"
                  value={instructor?.facebook}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Twitter</Form.Label>
                <Form.Control
                  type="text"
                  name="twitter"
                  value={instructor?.twitter}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Website</Form.Label>
                <Form.Control
                  type="text"
                  name="website"
                  value={instructor?.website}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          
          <Button type="submit" variant="success">
            Update Instructor
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default EditInstructor;
