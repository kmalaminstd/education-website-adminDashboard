import { useContext, useState } from "react";
import { Navbar, Container, Dropdown } from "react-bootstrap";
import { FaBars, FaUserCircle } from "react-icons/fa";
import { AuthContext } from "../../contexts/Auth.Context";
import { Link } from "react-router-dom";

const Topbar = ({ toggleSidebar }) => {
  const {adminLogout} = useContext(AuthContext)
  const [showProfile, setShowProfile] = useState(false);

  return (
    <Navbar bg="light" expand="lg" className="shadow-sm px-3">
      <Container fluid className="d-flex justify-content-between align-items-center">
        <FaBars className="me-3 d-md-none" size={20} onClick={toggleSidebar} />

        <Navbar.Brand href="#" className="fw-bold">Admin Dashboard</Navbar.Brand>

        {/* 👤 Profile Dropdown */}
        <Dropdown
          align="end"
          show={showProfile}
          onToggle={() => setShowProfile(!showProfile)}
        >
          <Dropdown.Toggle
            variant="light"
            className="border-0 bg-transparent d-flex align-items-center"
          >
            <FaUserCircle size={28} className="text-secondary" />
          </Dropdown.Toggle>

          <Dropdown.Menu>
            <Dropdown.Item as={Link} to="/admin-profile">Profile</Dropdown.Item>
            <Dropdown.Item as={Link} to="/settings" >Settings</Dropdown.Item>
            <Dropdown.Divider />
            <Dropdown.Item href="#" onClick={adminLogout}>Logout</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </Container>
    </Navbar>
  );
};

export default Topbar;
