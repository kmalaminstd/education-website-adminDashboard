import { useState } from "react";
import { Table, Form, Button, Badge, Dropdown } from "react-bootstrap";
import { FaEdit, FaTrashAlt, FaBan, FaSearch } from "react-icons/fa";
import PaginationComponent from "../components/Pagination";
import { useContext } from "react";
import { UserContext } from "../contexts/Users.context";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


const Users = () => {
  
  const { getAllUserFunc, allUsers, userPaginationInfo, updagteUserStatus } = useContext(UserContext)
  
  const [searchTerm, setSearchTerm] = useState("");
  
  const navigate = useNavigate()
  
  let userSerialNo = 1
  
  useEffect(() => {
    getAllUserFunc()
  },[])

  // Filtered users
  const filteredUsers = allUsers.filter(
    (u) =>
      u?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u?.phone?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Actions
  const handleDelete = (id) => {
    
  };

  const handleUserStatu = (id) => {
    
  };
  
  const onPageChange = (page) => {
    console.log(page)
  }

  return (
    <>
      <div className="adminusers-container">
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between mb-4">
          <h3 className="adminusers-title mb-3 mb-md-0">All Users</h3>

          <div className="adminusers-search-box d-flex align-items-center">
            <FaSearch className="adminusers-search-icon" />
            <Form.Control
              type="text"
              placeholder="Search user..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="adminusers-search-input"
            />
          </div>
        </div>

        <div className="table-responsive shadow-sm">
          <Table hover bordered className="align-middle adminusers-table mb-0">
            <thead className="adminusers-thead">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} >
                    <td>{userSerialNo++}</td>
                    <td style={{cursor: 'pointer'}} onClick={()=>navigate(`/user-profile/${user.id}`)}>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone_number}</td>
                    <td>
                      <Badge className={`adminusers-badge ${user.status === 'active' ? 'bg-success' : 'bg-danger'}`}>
                        {user.status}
                      </Badge>
                    </td>
                    <td>
                      <div className="adminusers-actions d-flex align-items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline-primary"
                          onClick={() => alert("Edit user")}
                        >
                          <FaEdit />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline-danger"
                          onClick={() => handleDelete(user.id)}
                        >
                          <FaTrashAlt />
                        </Button>
                        <select className="form-select" defaultValue={user.active} onChange={(e)=> updagteUserStatus(e.target.value, user.id)}>
                          <option value="active">Active</option>
                          <option value="banned">Banned</option>
                          <option value="blocked">Blocked</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center text-muted py-4">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>

        <PaginationComponent currentPage={userPaginationInfo?.currentPage} totalPages={userPaginationInfo?.totalPages} onPageChange={onPageChange} />
      </div>

    </>
  );
};

export default Users;
