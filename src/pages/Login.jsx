import { useContext, useState } from "react";
import { Card, Form, Button } from "react-bootstrap";
import { FaUserShield, FaLock } from "react-icons/fa";
import { AuthContext } from "../contexts/Auth.Context";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";


const AdminLogin = () => {
  const { adminLogin } = useContext(AuthContext)
  const [login, setLogin] = useState({ email: "", password: "", remember: false });

  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLogin({ ...login, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(!login.email || !login.password){
      toast.error('Invalid field')
    }

    try{

      const data = await adminLogin(login.email, login.password)
      if(data.status){
        toast.success(data.message)
        navigate('/')
      }

      if(!data.status){
        toast.error(data.message)
      }
      

    }catch(err){
      toast.error('Login failed')
    }
  };

  return (
    <div className="adminLogin_container d-flex justify-content-center align-items-center">
      <Card className="adminLogin_card shadow-sm p-4">
        <h3 className="text-center mb-4 adminLogin_title">
          <FaUserShield className="me-2" /> Admin Login
        </h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={login.email}
              onChange={handleChange}
              placeholder="Enter admin email"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={login.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3 d-flex align-items-center">
            <Form.Check
              type="checkbox"
              name="remember"
              checked={login.remember}
              onChange={handleChange}
              label="Remember Me"
            />
          </Form.Group>

          <Button type="submit" variant="primary" className="w-100">
            <FaLock className="me-1" /> Login
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default AdminLogin;
