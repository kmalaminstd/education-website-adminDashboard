import React, { useState } from "react";
import { Nav, Collapse } from "react-bootstrap";
import { 
  FaTachometerAlt, 
  FaUsers, 
  FaCog, 
  FaChevronDown, 
  FaChevronUp, 
  FaBars,
  FaBook,
  FaTags
} from "react-icons/fa";
import { MdPayment } from "react-icons/md";
import { Link } from "react-router-dom";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const [openUserMenu, setOpenUserMenu] = useState(false);
  const [openCourseMenu, setOpenCourseMenu] = useState(false);
  const [openCategoryMenu, setOpenCategoryMenu] = useState(false)
  const [openInstructorMenu, setOpenInstructorMenu] = useState(false)

  return (
    <div className={`sidebar d-flex flex-column bg-dark text-white ${isOpen ? "open" : ""}`}>
      <div className="sidebar-header d-flex align-items-center justify-content-between p-3 border-bottom">
        <h4 className="m-0">Admin</h4>
        <FaBars className="toggle-btn d-md-none" onClick={toggleSidebar} />
      </div>

      <Nav className="flex-column p-3">
        <Nav.Link as={Link} to="/" className="text-white mb-2">
          <FaTachometerAlt className="me-2" /> Dashboard
        </Nav.Link>

        {/* 👥 Users Dropdown */}
        <div className="nav-item mb-2">
          <div
            className="d-flex align-items-center justify-content-between text-white nav-link"
            onClick={() => setOpenUserMenu(!openUserMenu)}
            style={{ cursor: "pointer" }}
          >
            <span><FaUsers className="me-2" /> Users</span>
            {openUserMenu ? <FaChevronUp /> : <FaChevronDown />}
          </div>
          <Collapse in={openUserMenu}>
            <div className="ps-4">
              <Nav.Link as={Link} to="/users" className="text-white-50">All Users</Nav.Link>
              <Nav.Link as={Link} to="/add-user" className="text-white-50">Add User</Nav.Link>
            </div>
          </Collapse>
        </div>

        {/* 📘 Courses Dropdown */}
        <div className="nav-item mb-2">
          <div
            className="d-flex align-items-center justify-content-between text-white nav-link"
            onClick={() => setOpenCourseMenu(!openCourseMenu)}
            style={{ cursor: "pointer" }}
          >
            <span><FaBook className="me-2" /> Courses</span>
            {openCourseMenu ? <FaChevronUp /> : <FaChevronDown />}
          </div>
          <Collapse in={openCourseMenu}>
            <div className="ps-4">
              <Nav.Link as={Link} to="/courses" className="text-white-50">All Courses</Nav.Link>
              <Nav.Link as={Link} to="/add-course" className="text-white-50">Add Course</Nav.Link>
            </div>
          </Collapse>
        </div>

        {/*  Category Dropdown */}
        <div className="nav-item mb-2">
          <div
            className="d-flex align-items-center justify-content-between text-white nav-link"
            onClick={() => setOpenCategoryMenu(!openCategoryMenu)}
            style={{ cursor: "pointer" }}
          >
            <span><FaTags className="me-2" /> Category</span>
            {openCategoryMenu ? <FaChevronUp /> : <FaChevronDown />}
          </div>
          <Collapse in={openCategoryMenu}>
            <div className="ps-4">
              <Nav.Link as={Link} to="/categories" className="text-white-50">All Categories</Nav.Link>
              <Nav.Link as={Link} to="/add-category" className="text-white-50">Add Category</Nav.Link>
            </div>
          </Collapse>
        </div>
        
        {/*  Instructor Dropdown */}
        <div className="nav-item mb-2">
          <div
            className="d-flex align-items-center justify-content-between text-white nav-link"
            onClick={() => setOpenInstructorMenu(!openInstructorMenu)}
            style={{ cursor: "pointer" }}
          >
            <span><FaTags className="me-2" /> Instructor</span>
            {openInstructorMenu ? <FaChevronUp /> : <FaChevronDown />}
          </div>
          <Collapse in={openInstructorMenu}>
            <div className="ps-4">
              <Nav.Link as={Link} to="/all-instructors" className="text-white-50">All Instructors</Nav.Link>
              <Nav.Link as={Link} to="/add-instructor" className="text-white-50">Add Instructor</Nav.Link>
            </div>
          </Collapse>
        </div>
        
        <Nav.Link as={Link} to="/enrollment" className="text-white">
          <MdPayment className="me-2" /> Enrollment
        </Nav.Link>

        <Nav.Link as={Link} to="/payments" className="text-white">
          <MdPayment className="me-2" /> Payment
        </Nav.Link>

        <Nav.Link as={Link} to="/settings" className="text-white">
          <FaCog className="me-2" /> Settings
        </Nav.Link>
      </Nav>
    </div>
  );
};

export default Sidebar;
