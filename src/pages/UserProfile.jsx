
import { useContext, useEffect } from "react";
import { Card, Row, Col, Table, Badge, ProgressBar, Button } from "react-bootstrap";
import { FaUser, FaBook, FaDollarSign, FaClock } from "react-icons/fa";
import { useParams } from "react-router-dom";
import { UserContext } from "../contexts/Users.context";
import { PaymentContext } from "../contexts/Payment.context";


const UserProfile = () => {
  
  const { usersAllDetails, userDetails } = useContext(UserContext)
  const { userPaymentHistoryById, userPaymentHistory } = useContext(PaymentContext)
  
  const { id } = useParams()
  
  useEffect(()=> {
    if(id){
      usersAllDetails(id)
      userPaymentHistoryById(id)
    }
  },[id])
  // console.log(userDetails)
  // Example user data


  return (
    
    <div className="adminUserProfile_container p-3">

      {/* User Info Card */}
      
      {
        userDetails ? (
          
          <Card className="mb-4 shadow-sm">
            <Card.Body>
              <Row className="align-items-center">
                <Col md={3} className="text-center mb-3 mb-md-0">
                  {
                    userDetails.profile_image ? (
                      
                    <img src={ userDetails.profile_image } style={{height: "80px", width: "80px", borderRadius: "50%"}} />
                    ) : (
                      <FaUser size={60} className="text-primary mb-2" />
                    )
                  }
                  <h5>{userDetails.user_name}</h5>
                  <Badge bg={userDetails.user_status === "active" ? "success" : "secondary"}>{ userDetails.user_status }</Badge>
                </Col>
                <Col md={9}>
                  <Row>
                    <Col md={6}>
                      <p><strong>Email:</strong> {userDetails.user_email}</p>
                      <p><strong>Phone:</strong> {userDetails.phone_number}</p>
                    </Col>
                    <Col md={6}>
                      <p><strong>Joined:</strong> { userDetails.joinedAt } </p>
                      <p><strong>Total Payments:</strong> {userDetails.total_amount}</p>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        ) : <div>Loading...</div>
      }

      {/* Statistics */}
      {
        userDetails ? (
          
          <Row className="mb-4 adminUserProfile_stats">
            <Col md={3} xs={6} className="mb-2">
              <Card className="text-center shadow-sm py-3">
                <FaBook className="text-warning mb-2" size={25} />
                <h5>{userDetails.totalCourses}</h5>
                <p className="mb-0">Courses Enrolled</p>
              </Card>
            </Col>
            <Col md={3} xs={6} className="mb-2">
              <Card className="text-center shadow-sm py-3">
                <FaDollarSign className="text-success mb-2" size={25} />
                <h5>${userDetails.total_amount}</h5>
                <p className="mb-0">Total Payments</p>
              </Card>
            </Col>
            <Col md={3} xs={6} className="mb-2">
              <Card className="text-center shadow-sm py-3">
                <FaClock className="text-info mb-2" size={25} />
                <h5>{userDetails.totalCourses}</h5>
                <p className="mb-0">Active Courses</p>
              </Card>
            </Col>
            <Col md={3} xs={6} className="mb-2">
              <Card className="text-center shadow-sm py-3">
                <FaBook className="text-secondary mb-2" size={25} />
                <h5>{0}</h5>
                <p className="mb-0">Completed Courses</p>
              </Card>
            </Col>
          </Row>
          
        ) : <div>Loading...</div>
      }

      {/* Recent Courses */}
      
      <h5 className="mb-3">Recent Courses</h5>
      
      {
        userDetails?.courses ? (
          userDetails.courses.map((course, i) => (
            
            <Card className="mb-3 shadow-sm" key={i}>
                <Card.Body>
                  <Row className="align-items-center">
                   <Col md={6}><strong>{course.course_name}</strong></Col>
                    <Col md={4}>
                      <ProgressBar now={course.progress} label={`${course.progress}%`} />
                    </Col>
                    <Col md={2} className="text-end">
                      <Badge bg={course.course_status ? "success" : "secondary"}>
                        {course.course_status ? 'Active' : 'Inactive'}
                      </Badge>
                    </Col>
                 </Row>
                </Card.Body>
             </Card>
          ))
        ) : 
        (
          <div>
            <h4 className="text-primary">No courses Found</h4>
          </div>
        )
      }
      

      {/* Payments History */}
      <h5 className="mt-4 mb-3">Payments History</h5>
      <Table striped bordered hover responsive className="adminUserProfile_table">
        <thead>
          <tr>
            <th>#</th>
            <th>Date</th>
            <th>Course Name</th>
            <th>Amount ($)</th>
            <th>Method</th>
            <th>Payment Status</th>
            <th>Enrollment Status</th>
            <th>Paid Status</th>
          </tr>
        </thead>
        <tbody>
          {userPaymentHistory.map((pay, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{ pay.course_name }</td>
              <td>{pay.payment_date}</td>
              <td>{pay.amount}</td>
              <td>{pay.method}</td>
              <td>
                <Badge bg={pay.payment_status === "success" ? "success" : "secondary"}>
                  {pay.payment_status}
                </Badge>
              </td>
              <td>
                <Badge bg={pay.enrollment_status === "active" ? "success" : "secondary"}>
                  {pay.enrollment_status}
                </Badge>
              </td>
              <td>
                <Badge bg={pay.course_paid === "paid" ? "success" : "secondary"}>
                  {pay.course_paid}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default UserProfile;
