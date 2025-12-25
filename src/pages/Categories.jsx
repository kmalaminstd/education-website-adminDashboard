import { useContext, useState } from "react";
import { Table, Button, Form, Pagination, InputGroup } from "react-bootstrap";
import { FaEdit, FaTrashAlt, FaPlus, FaBan } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { CourseContext } from "../contexts/Course.context";


const AllCategories = () => {

  const {courseCategories, deActivateCategory, activateCategory, deleteCategory} = useContext(CourseContext)

  

  const navigate = useNavigate();

  const [search, setSearch] = useState("");


  

  // Filter categories
  const filtered = courseCategories?.result?.filter((cat) =>
    cat.name.toLowerCase().includes(search.toLowerCase()) ||
    (cat.active ? "active" : "inactive").includes(search.toLowerCase())
  );

  // Pagination logic
  

  const handleDelete = (id) => {
    if (window.confirm("Are you sure to delete this category?")) {
      deleteCategory(id)
    }
  };

  return (
    <div className="adminCategory_container p-3">
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap">
        <h3 className="fw-bold text-secondary">All Categories</h3>
        <Button
          variant="primary"
          onClick={() => navigate("/add-category")}
        >
          <FaPlus className="me-1" /> Add Category
        </Button>
      </div>

      <InputGroup className="mb-3 adminCategory_search">
        <Form.Control
          placeholder="Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </InputGroup>

      <Table striped bordered hover responsive className="adminCategory_table">
        <thead>
          <tr>
            <th>#</th>
            <th>Category Name</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filtered?.map((cat, index) => (
            <tr key={cat.id}>
              <td>{index + 1}</td>
              <td>{cat.name}</td>
              <td>
                <span
                  className={`badge ${
                    cat.active ? "bg-success" : "bg-secondary"
                  }`}
                >
                  {cat.active ? "Active" : "Inactive"}
                </span>
              </td>
              <td>
                <Button
                  size="sm"
                  variant="outline-primary"
                  className="me-2"
                  onClick={() => navigate(`/edit-category/${cat.id}`)}
                >
                  <FaEdit />
                </Button>
                <Button
                  size="sm"
                  variant="outline-danger"
                  onClick={() => handleDelete(cat.id)}
                >
                  <FaTrashAlt />
                </Button>
                {
                  cat.active ?
                    <Button 
                      onClick={()=>deActivateCategory(cat.id)}
                      size="sm"
                      className={`ms-2 ${cat.active ? "bg-success" : "bg-warning"}`}
                    >
                      <FaBan />
                    </Button> :
                    <Button 
                      onClick={()=>activateCategory(cat.id)}
                      size="sm"
                      className={`ms-2 ${cat.active ? "bg-success" : "bg-warning"}`}
                    >
                      <FaBan />
                    </Button>
                }
              </td>
            </tr>
          ))}

          {filtered?.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center">
                No categories found.
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      {/* Pagination */}

    </div>
  );
};

export default AllCategories;
