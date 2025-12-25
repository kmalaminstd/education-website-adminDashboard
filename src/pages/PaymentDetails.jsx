
import { useContext, useState } from "react";
import { Card, Row, Col, Table, Badge, Form } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { PaymentContext } from "../contexts/Payment.context";
import { useEffect } from "react";
// import dateFormat from "dateFormat"


const PaymentDetails = () => {
  const {paymentDetails, userPaymentDetails, changePaymentStatus} = useContext(PaymentContext)
  
  
  const { id, user_id, course_id } = useParams();
  // console.log(id, user_id, course_id)
  
  useEffect(()=>{
    if(id && user_id && course_id){
      paymentDetails(id, user_id, course_id)
    }
  },[id, user_id, course_id])
  
  

  return (
    <div className="admin_payment_details_container p-3">
      <h3 className="mb-4">Payment Details</h3>

      <Card className="mb-4 shadow-sm">
        <Card.Body>
          <Row>
            <Col md={6}>
              <p><strong>User:</strong> {userPaymentDetails?.name}</p>
              <p><strong>Date:</strong> {userPaymentDetails?.created_at}</p>
            </Col>
            <Col md={6}>
              <p><strong>Amount:</strong> ${userPaymentDetails?.amount}</p>
              <p>
                <strong>Status:</strong>{" "}
                <Badge bg={userPaymentDetails?.status === "success" ? "success" : "secondary"}>{userPaymentDetails?.status}</Badge>
              </p>
              <p><strong>Method:</strong> {userPaymentDetails?.method}</p>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <h5>Courses Purchased</h5>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Course</th>
            <th>Price ($)</th>
          </tr>
        </thead>
        <tbody>
            <tr>
              <td>{1}</td>
              <td>{userPaymentDetails?.course_name}</td>
              <td>{userPaymentDetails?.coursePrice}</td>
            </tr>
          {/* {payment.courses.map((c, index) => (
          ))}*/}
        </tbody>
      </Table>
      
      <h5 className="mt-5">Course Actions</h5>
      <Row>
        
        <div className="col-md-6">
          <Form.Select aria-label="Default select example" onChange={(e)=> changePaymentStatus(e.target.value, id, course_id, user_id)} value={userPaymentDetails?.status}>
            <option value="pending">Pending</option>
            <option value="success">Success</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
          </Form.Select>
        </div>
        
      </Row>
      
    </div>
  );
};

export default PaymentDetails;
