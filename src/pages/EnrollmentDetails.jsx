import React, { useContext } from "react";
import { Card, Row, Col, Badge, Button } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { EnrollmentContext } from "../contexts/Enrollment.context";
import { useEffect } from "react";

export default function EnrollmentDetails() {
  
  const {enrollmentDetails, enrollDetails} = useContext(EnrollmentContext)
   
  const {enroll_id} = useParams()
  
  useEffect(()=> {
    // if(enroll_id){
    // }
      enrollmentDetails(enroll_id)
  },[enroll_id])
  
      console.log(enrollDetails)
  // DUMMY ENROLLMENT DATA
  const enrollment = {
    id: 1012,
    status: "approved", // "pending", "canceled"
    isPaid: true,
    paymentMethod: "Credit Card",
    transactionId: "TXN-88292-ABCD",
    amount: 150,
    createdAt: "2025-01-20",
  };

  // DUMMY USER DATA
  // const enrollDetails = {
  //   id: 33,
  //   name: "Aminul Islam",
  //   email: "amin@example.com",
  //   phone: "+8801833-xxx-xxx",
  //   country: "Bangladesh",
  // };

  // DUMMY COURSE DATA
  const course = {
    id: 450,
    title: "Mastering MERN Stack Development",
    category: "Web Development",
    active: true,
    price: 150,
    thumbnail:
      "https://dummyimage.com/600x300/265367/ffffff&text=MERN+Stack+Course",
  };

  if(!enrollDetails){
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    )
  }
  
  return (
    <div className="adminEnrollDetails_container p-3">

      {/* PAGE HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
        <h2 className="fw-bold text-secondary">Enrollment Details</h2>
        <Button variant="primary">← Back to All Enrollments</Button>
      </div>

      <Row className="g-4">

        {/* ENROLLMENT INFO */}
        <Col lg={6}>
          <Card className="adminEnrollDetails_card shadow-sm">
            <Card.Header className="fw-bold">Enrollment Information</Card.Header>
            <Card.Body>
              <p><strong>Enrollment ID:</strong> #{enrollDetails?.id}</p>

              <p>
                <strong>Payment Status:</strong>{" "}
                <Badge bg={enrollDetails?.payment_status === "success" ? "success" : "warning"}>
                  {enrollDetails?.payment_status}
                </Badge>
              </p>

              <p>
                <strong>Paid Status:</strong>{" "}
                <Badge bg={enrollDetails?.isPaid === 'paid' ? "success" : "secondary"}>
                  {enrollDetails?.isPaid}
                </Badge>
              </p>

              <p><strong>Payment Method:</strong> {enrollDetails?.payment_method}</p>
              <p><strong>Transaction ID:</strong> {enrollDetails?.transaction_id}</p>
              <p><strong>Amount Paid:</strong> ${enrollDetails?.paid_amount}</p>
              <p><strong>Enrollment Date:</strong> {enrollDetails?.createdAt}</p>
            </Card.Body>
          </Card>
        </Col>

        {/* USER INFO */}
        <Col lg={6}>
          <Card className="adminEnrollDetails_card shadow-sm">
            <Card.Header className="fw-bold">User Information</Card.Header>
            <Card.Body>
              <p><strong>User ID:</strong> #{enrollDetails?.user_id}</p>
              <p><strong>Full Name:</strong> {enrollDetails?.user_name}</p>
              <p><strong>Email:</strong> {enrollDetails?.email}</p>
              <p><strong>Phone:</strong> {enrollDetails?.phone}</p>
              <p><strong>Country:</strong> {enrollDetails?.country}</p>
            </Card.Body>
          </Card>
        </Col>

        {/* COURSE INFO */}
        <Col lg={12}>
          <Card className="adminEnrollDetails_card shadow-sm">
            <Card.Header className="fw-bold">Course Information</Card.Header>
            <Card.Body>
              <Row className="align-items-center">
                <Col md={4}>
                  <img
                    src={course.thumbnail}
                    alt="Course Thumbnail"
                    className="img-fluid rounded adminEnrollDetails_courseImg"
                  />
                </Col>

                <Col md={8}>
                  <h4 className="fw-bold">{course.title}</h4>
                  <p><strong>Course ID:</strong> #{course.id}</p>
                  <p><strong>Category:</strong> {course.category}</p>

                  <p>
                    <strong>Status:</strong>{" "}
                    <Badge bg={course.active ? "success" : "secondary"}>
                      {course.active ? "Active" : "Inactive"}
                    </Badge>
                  </p>

                  <p><strong>Course Price:</strong> ${course.price}</p>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>

      </Row>
    </div>
  );
}
