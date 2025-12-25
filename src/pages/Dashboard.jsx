
import { useContext } from "react";
import { Card, Row, Col, ProgressBar } from "react-bootstrap";
import {
  FaUser,
  FaBook,
  FaShoppingCart,
  FaChartLine,
  FaArrowUp,
  FaArrowDown,
} from "react-icons/fa";
import { StatsContext } from "../contexts/Stats.context";
import { useEffect } from "react";
import ComparisionChart from "../components/ComparisionChart";

const Dashboard = () => {
  
  const {overviewstats, getoverviewStats, twoMonthCompStat, twoMonthCompStats} = useContext(StatsContext)

  useEffect(() => {
    getoverviewStats()
    twoMonthCompStat()
  },[])
  
  const userDiff = (twoMonthCompStats?.current_month_users ?? 0) - (twoMonthCompStats?.last_month_users ?? 0)
  
  
  console.log(userDiff)
  console.log(twoMonthCompStats)
  
  return (
    <div className="admindash-container">
      <h2 className="admindash-title mb-4">Welcome to Admin Dashboard</h2>
      <p className="admindash-subtitle mb-5">
        Here’s a summary of your system performance.
      </p>

      {/* ====== Stats Cards ====== */}
      <Row className="g-4 mb-4">
        <Col xs={12} sm={6} lg={3}>
          <Card className="admindash-card shadow-sm border-0">
            <Card.Body className="d-flex align-items-center justify-content-between">
              <div>
                <h6 className="admindash-card-title">Total Users</h6>
                <h3 className="admindash-card-value">{overviewstats?.total_users}</h3>
                <span className={`admindash-trend ${userDiff >= 0 ? "text-success" : "text-danger"}`}>
                  {
                    userDiff >= 0 ?  <FaArrowUp />  : <FaArrowDown />
                  }
                  {
                    userDiff >= 0 ?  ` + ${userDiff}`  : `${userDiff}`
                  }
                </span>
              </div>
              <div className="admindash-icon-box bg-primary bg-opacity-10 text-primary">
                <FaUser size={28} />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} sm={6} lg={3}>
          <Card className="admindash-card shadow-sm border-0">
            <Card.Body className="d-flex align-items-center justify-content-between">
              <div>
                <h6 className="admindash-card-title">Total Courses</h6>
                <h3 className="admindash-card-value">{ overviewstats?.total_courses }</h3>
                <span className={"admindash-trend"}>
                  <FaArrowUp /> +5%
                </span>
              </div>
              <div className="admindash-icon-box bg-warning bg-opacity-10 text-warning">
                <FaBook size={28} />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} sm={6} lg={3}>
          <Card className="admindash-card shadow-sm border-0">
            <Card.Body className="d-flex align-items-center justify-content-between">
              <div>
                <h6 className="admindash-card-title">Total Orders</h6>
                <h3 className="admindash-card-value">{ overviewstats?.total_orders }</h3>
                <span className="admindash-trend text-danger">
                  <FaArrowDown /> -3%
                </span>
              </div>
              <div className="admindash-icon-box bg-danger bg-opacity-10 text-danger">
                <FaShoppingCart size={28} />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} sm={6} lg={3}>
          <Card className="admindash-card shadow-sm border-0">
            <Card.Body className="d-flex align-items-center justify-content-between">
              <div>
                <h6 className="admindash-card-title">Total Revenue</h6>
                <h3 className="admindash-card-value"> { overviewstats?.total_revenue } </h3>
                <span className="admindash-trend text-success">
                  <FaArrowUp /> +8%
                </span>
              </div>
              <div className="admindash-icon-box bg-success bg-opacity-10 text-success">
                <FaChartLine size={28} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* ====== Charts / Reports Section ====== */}
      <Row className="g-4">
        <Col lg={8}>
          <Card className="admindash-chart-card shadow-sm border-0">
            <Card.Body>
              <h5 className="admindash-section-title mb-4">
                Monthly Performance
              </h5>
              <ComparisionChart />
              {/* <div className="admindash-chart-placeholder">
               
              </div>*/}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="admindash-progress-card shadow-sm border-0">
            <Card.Body>
              <h5 className="admindash-section-title mb-4">Progress Overview</h5>

              <div className="mb-3">
                <p className="mb-1 small fw-semibold">User Growth</p>
                <ProgressBar
                  now={80}
                  label={`80%`}
                  variant="primary"
                  className="admindash-progress"
                />
              </div>

              <div className="mb-3">
                <p className="mb-1 small fw-semibold">Course Completion</p>
                <ProgressBar
                  now={60}
                  label={`60%`}
                  variant="warning"
                  className="admindash-progress"
                />
              </div>

              <div>
                <p className="mb-1 small fw-semibold">Sales Target</p>
                <ProgressBar
                  now={75}
                  label={`75%`}
                  variant="success"
                  className="admindash-progress"
                />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
