import { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";


const AdminSettings = () => {
  const [admin, setAdmin] = useState({
    name: "Admin John",
    email: "admin@example.com",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated Admin Info:", admin);
    alert("Settings updated successfully!");
  };

  return (
    <div className="admin_settings_container p-3">
      <Card className="shadow-sm">
        <Card.Body>
          <h3 className="mb-4">Settings</h3>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={admin.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={admin.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={admin.password}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Confirm Password</Form.Label>
              <Form.Control
                type="password"
                name="confirmPassword"
                value={admin.confirmPassword}
                onChange={handleChange}
              />
            </Form.Group>

            <Button type="submit" variant="success">
              Save Changes
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default AdminSettings;
