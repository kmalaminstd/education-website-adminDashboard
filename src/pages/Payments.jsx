import React, { useState } from "react";
import { useContext } from "react";
import { Table, Button, Form, Pagination, Badge } from "react-bootstrap";
import { FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { PaymentContext } from "../contexts/Payment.context";
import dateFormat from "dateformat"


const Payments = () => {
  
  const {allPayments, allPaymentsPagination, downloadExcel} = useContext(PaymentContext)
  
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;


  const filtered = allPayments.filter((p) => p?.user?.toLowerCase().includes(search.toLowerCase()));
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = filtered.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  
  const date = new Date()
  
  // console.log(allPayments)

  return (
    <div className="admin_payments_container p-3">
      <h3 className="mb-3">Payments</h3>

      <Form.Control
        type="text"
        placeholder="Search by user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-3"
      />
      
      <div className="p-act-btns my-3 d-flex gap-3">
        <Button onClick={downloadExcel}>
          Download Excel
        </Button>
        <Button>
          Download CSV
        </Button>
      </div>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>User</th>
            <th>Date</th>
            <th>Amount ($)</th>
            <th>Method</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {allPayments.map((p, i) => (
            <tr key={p.id}>
              <td>{indexOfFirst + i + 1}</td>
              <td>{p.name}</td>
              <td>{dateFormat(p.created_at, "dddd, mmmm dS, yyyy, h:MM:ss TT")}</td>
              <td>{p.amount}</td>
              <td>{p.method}</td>
              <td>
                <Badge bg={p.status === "success" ? "success" : "secondary"}>{p.status}</Badge>
              </td>
              <td>
                <Button size="sm" variant="outline-primary" onClick={() => navigate(`/payment-details/${p.id}/${p.user_id}/${p.course_id}`)}>
                  <FaEye /> Details
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      
      
      
      
      {allPaymentsPagination?.totalPages > 1 && (
        <Pagination className="justify-content-center">
          {[...Array(allPaymentsPagination?.totalPages)].map((_, i) => (
            <Pagination.Item key={i} active={i + 1 === currentPage} onClick={() => setCurrentPage(i + 1)}>
              {i + 1}
            </Pagination.Item>
          ))}
        </Pagination>
      )}
    </div>
  );
};

export default Payments;
