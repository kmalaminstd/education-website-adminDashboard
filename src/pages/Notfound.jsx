
import { Button, Container, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";


const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Container className="notfound_container d-flex justify-content-center align-items-center">
      <Row className="text-center">
        <Col>
          <h1 className="notfound_title display-1 text-danger">404</h1>
          <h3 className="notfound_subtitle mb-3">Oops! Page Not Found</h3>
          <p className="notfound_text mb-4">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          <Button variant="primary" onClick={() => navigate("/")}>
            Go Back to Dashboard
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default NotFound;
