import { useContext, useState } from "react";
import { Card, Form, Button, Row, Col } from "react-bootstrap";
import { InstructContext } from "../contexts/Instructor.context";
import { useNavigate } from "react-router-dom";

const AddInstructor = () => {

  const { addInstructor } = useContext(InstructContext)

  const [instructor, setInstructor] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    qualification: "",
    expertise: "",
    bio: "",
    linkedin: "",
    facebook: "",
    twitter: "",
    website: "",
    experience_years: "",
    active: "1",
    image: ""
  });

  const navigate = useNavigate()
  

  const handleChange = (e) => {

    const {name, value, files} = e.target

    setInstructor({ ...instructor, [name]: files ? files[0] : value, ...(files && {imageFile: files[0]}) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{

      const data = await addInstructor(instructor)
      console.log(data)
      if(data.status){
        setInstructor({
          name: "",
          email: "",
          phone: "",
          designation: "",
          qualification: "",
          expertise: "",
          bio: "",
          linkedin: "",
          facebook: "",
          twitter: "",
          website: "",
          experience_years: "",
          active: "1",
          image: ""
        })
        navigate('/all-instructors')
      }

    }catch(err){
      console.log(err);
      
    }
    
  };

  return (
    <div className="adminInstructor_container p-3">
      <Card className="adminInstructor_card shadow-sm p-4">
        <h3 className="mb-4">Add Instructor</h3>

        <Form onSubmit={handleSubmit} encType="multipart/form-data">
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={instructor.name}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={instructor.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  type="text"
                  name="phone"
                  value={instructor.phone}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Designation</Form.Label>
                <Form.Control
                  type="text"
                  name="designation"
                  value={instructor.designation}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Qualification</Form.Label>
                <Form.Control
                  type="text"
                  name="qualification"
                  value={instructor.qualification}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Expertise</Form.Label>
                <Form.Control
                  type="text"
                  name="expertise"
                  placeholder="e.g. AI, Web Development"
                  value={instructor.expertise}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Experience (years)</Form.Label>
                <Form.Control
                  type="number"
                  name="experience_years"
                  value={instructor.experience_years}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Status</Form.Label>
                <Form.Select
                  name="active"
                  value={instructor.active}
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
              value={instructor.bio}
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
                  value={instructor.linkedin}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Facebook</Form.Label>
                <Form.Control
                  type="text"
                  name="facebook"
                  value={instructor.facebook}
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
                  value={instructor.twitter}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Website</Form.Label>
                <Form.Control
                  type="text"
                  name="website"
                  value={instructor.website}
                  onChange={handleChange}
                />
              </Form.Group>

              
            </Col>

            <Col md="12">
              <Form.Group className="mb-3">
                <Form.Label>Image</Form.Label>
                <Form.Control
                  type="file"
                  name="image"
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <Button type="submit" variant="success" className="mt-3">
            Add Instructor
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default AddInstructor;
