import React, { useState } from 'react';
import { Form, Button, Card } from 'react-bootstrap';
import { FaUserPlus } from 'react-icons/fa';

const AddUser = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    status: 'active',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('New User:', formData);
  };

  return (
    <div className="adminUser_container">
      <Card className="adminUser_card">
        <Card.Body>
          <div className="adminUser_header">
            <FaUserPlus size={24} />
            <h3>Add New User</h3>
          </div>

          <Form onSubmit={handleSubmit} className="adminUser_form">
            <Form.Group className="adminUser_formGroup">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter full name"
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
                placeholder="Enter email address"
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
                placeholder="Enter phone number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="adminUser_formGroup">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="adminUser_formGroup">
              <Form.Label>Status</Form.Label>
              <Form.Select name="status" value={formData.status} onChange={handleChange}>
                <option value="active">Active</option>
                <option value="banned">Banned</option>
              </Form.Select>
            </Form.Group>

            <Button variant="primary" type="submit" className="adminUser_submitBtn">
              Add User
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default AddUser;
