import React, { useState, useEffect } from 'react';
import { Form, Button, Card } from 'react-bootstrap';
import { FaUserEdit } from 'react-icons/fa';

const EditUser = ({ user }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    status: 'active',
  });

  useEffect(() => {
    if (user) setFormData(user);
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    console.log('Updated User:', formData);
  };

  return (
    <div className="adminUser_container">
      <Card className="adminUser_card">
        <Card.Body>
          <div className="adminUser_header">
            <FaUserEdit size={24} />
            <h3>Edit User</h3>
          </div>

          <Form onSubmit={handleUpdate} className="adminUser_form">
            <Form.Group className="adminUser_formGroup">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="adminUser_formGroup">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="adminUser_formGroup">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="adminUser_formGroup">
              <Form.Label>Status</Form.Label>
              <Form.Select name="status" value={formData.status} onChange={handleChange}>
                <option value="active">Active</option>
                <option value="banned">Banned</option>
              </Form.Select>
            </Form.Group>

            <Button variant="success" type="submit" className="adminUser_submitBtn">
              Update User
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default EditUser;
