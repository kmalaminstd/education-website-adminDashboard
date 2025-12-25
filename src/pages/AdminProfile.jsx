
import { useContext } from "react";
import { Card, Row, Col, Badge } from "react-bootstrap";
import { FaUser, FaDollarSign, FaBook } from "react-icons/fa";
import { AuthContext } from "../contexts/Auth.Context";


const AdminProfile = () => {
  
  const {userInfo} = useContext(AuthContext)

  return (
    <div className="admin_profile_container p-3">
      <Card className="mb-4 shadow-sm">
        <Card.Body>
          <Row className="align-items-center">
            <Col md={3} className="text-center mb-3 mb-md-0">
              <FaUser size={60} className="text-primary mb-2" />
              <h5>{userInfo?.name}</h5>
              <Badge bg="success">{userInfo?.role || "Admin"}</Badge>
            </Col>
            <Col md={9}>
              <p><strong>Email:</strong> {userInfo?.email}</p>
              <p><strong>Joined:</strong> {userInfo?.created_at}</p>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <Row className="mb-4">
        <Col md={4} xs={6} className="mb-2">
          <Card className="text-center shadow-sm py-3">
            <FaUser className="text-warning mb-2" size={25} />
            <h5>{userInfo?.totalUsers || 0}</h5>
            <p className="mb-0">Total Users</p>
          </Card>
        </Col>
        <Col md={4} xs={6} className="mb-2">
          <Card className="text-center shadow-sm py-3">
            <FaBook className="text-info mb-2" size={25} />
            <h5>{userInfo?.totalCourses || 0}</h5>
            <p className="mb-0">Total Courses</p>
          </Card>
        </Col>
        <Col md={4} xs={12} className="mb-2">
          <Card className="text-center shadow-sm py-3">
            <FaDollarSign className="text-success mb-2" size={25} />
            <h5>${userInfo?.totalPayments || 0}</h5>
            <p className="mb-0">Total Payments</p>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminProfile;
