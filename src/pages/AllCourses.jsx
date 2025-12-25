import React, { useState } from "react";
import { Table, Form, Button, Dropdown } from "react-bootstrap";
import { FaEdit, FaTrash, FaSearch, FaFilter, FaEye, FaBan } from "react-icons/fa";
import PaginationComponent from "../components/Pagination";
import { useContext } from "react";
import { CourseContext } from "../contexts/Course.context";
import { useNavigate } from "react-router-dom";


const AllCourses = () => {
  const { courses, changeCourseStatus, coursesPagination, deleteCourse } = useContext(CourseContext)
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  
  // console.log(coursesPagination)
  
  const navigate = useNavigate()

  const onPageChange = (page) => {
    console.log(page)
  }

  const filteredCourses = courses.filter(
    (course) =>
      (filter === "all" || course.status === filter) &&
      course.title.toLowerCase().includes(search.toLowerCase())
  );
  
  const handleCourseStatusChange = async (id, active) => {
    const activeIndicator = {
      1: 0,
      0: 1
    }
    
    await changeCourseStatus(id, activeIndicator[active])
    
  }

  return (
    <div className="adminCourse_container">
      <div className="adminCourse_header">
        <h3>All Courses</h3>
        <div className="adminCourse_controls">
          <div className="adminCourse_search">
            <FaSearch />
            <Form.Control
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <Form.Select
            className="adminCourse_filter"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </Form.Select>
        </div>
      </div>

      <Table responsive bordered hover className="adminCourse_table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Course Title</th>
            <th>Instructor</th>
            <th>Modules</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredCourses.map((course, i) => (
            <tr key={course.id}>
              <td>{i + 1}</td>
              <td>{course.title}</td>
              <td>{course.instructor_name}</td>
              <td>
                {course.modules.length} 
                
                <Button variant="success" size="sm" className="ms-2" onClick={()=>navigate(`/course-modules/${course.id}`)}>
                  <FaEye />
                </Button>
              </td>
              <td>
                <span
                  className={`adminCourse_status ${
                    course.active ? "active" : "inactive"
                  }`}
                >
                  {course.active ? 'Active' : "Inactive"}
                </span>
              </td>
              <td>
                <Button variant="primary" size="sm" className="me-2" onClick={() => navigate(`/edit-course/${course.id}`)}>
                  <FaEdit />
                </Button>
                <Button variant="danger" size="sm" className="me-2" onClick={()=>deleteCourse(course.id)}>
                  <FaTrash />
                </Button>
                <Button variant="success" size="sm" onClick={()=>navigate(`/course/${course.id}`)}>
                  <FaEye />
                </Button>
                <Button size="sm" onClick={()=>handleCourseStatusChange(course.id, course.active)} className="ms-2" variant={`${course.active ? "success" : "warning"}`}>
                  <FaBan />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      
      {
        coursesPagination &&(
          <PaginationComponent currentPage={coursesPagination.currentPage} totalPages={coursesPagination.totalPage} onPageChange={onPageChange} />
        )
      }
    </div>
  );
};

export default AllCourses;
