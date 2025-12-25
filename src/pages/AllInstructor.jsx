import { useContext, useEffect, useState } from "react";
import { Card, Table, Button, Badge } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { InstructContext } from "../contexts/Instructor.context";
import { FaBan, FaEdit, FaEye, FaTrash } from "react-icons/fa";

const AllInstructors = () => {
  const {instructors, activateInstructor, deactivateInstructor, deleteInstructor} = useContext(InstructContext)
  
  const navigate = useNavigate()

  // useEffect(() => {
  //   (async () => {
  //     try {
  //       const res = await fetch("http://localhost:5111/admin/instructors");
  //       const data = await res.json();
  //       setInstructors(data.result || []);
  //     } catch (err) {
  //       console.log(err);
  //     }
  //   })();
  // }, []);

  return (
    <div className="adminInstructor_container p-3">
      <Card className="adminInstructor_card shadow-sm p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3>All Instructors</h3>
          <Link to="/add-instructor">
            <Button variant="primary">Add New Instructor</Button>
          </Link>
        </div>

        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Photo</th>
              <th>Name</th>
              <th>Email</th>
              <th>Designation</th>
              <th>Expertise</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {instructors?.length > 0 ? (
              instructors.map((inst, index) => (
                <tr key={inst.id}>
                  <td>{index + 1}</td>
                  <td>
                    <img
                      src={inst.image || "/efault-avatar.png"}
                      alt={inst.name}
                      width="40"
                      height="40"
                      style={{ borderRadius: "50%", objectFit: "cover" }}
                    />
                  </td>
                  <td>{inst.name}</td>
                  <td>{inst.email}</td>
                  <td>{inst.designation}</td>
                  <td>{inst.expertise}</td>
                  <td>
                    {inst.active ? (
                      <Badge bg="success">Active</Badge>
                    ) : (
                      <Badge bg="secondary">Inactive</Badge>
                    )}
                  </td>
                  <td>
                    <Link to={`/edit-instructor/${inst.id}`}>
                      <Button size="sm" variant="secondary" className="me-2">
                        <FaEdit />
                      </Button>
                    </Link>
                    <Button size="sm" variant="danger" onClick={()=>deleteInstructor(inst.id)}>
                      <FaTrash />
                    </Button>
                    {
                      inst.active ? 
                      (
                        <Button size="sm" variant="success" onClick={()=>deactivateInstructor(inst.id)}>
                          <FaBan />
                        </Button>
                      ) : 
                      (
                        <Button size="sm" variant="primary" onClick={()=>activateInstructor(inst.id)}>
                          <FaBan />
                        </Button>
                      )
                    }
                    
                    <Button size="sm" variant="info" onClick={()=>navigate(`/instructor-details/${inst.id}`)}>
                      <FaEye />
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center">
                  No instructors found
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default AllInstructors;
