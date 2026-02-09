import React from "react";
import { Card, CardBody, CardTitle, CardText, Row, Col } from "reactstrap";

const Dashboard = () => {
  return (
    <div>
      <h2 className="mb-4">Overview</h2>

      <Row className="g-3">
        <Col md={4} sm={6}>
          <Card className="shadow-sm dashboard-card">
            <CardBody>
              <CardTitle tag="h6" className="text-muted">
                Total Users
              </CardTitle>
              <CardText className="display-6 fw-semibold">120</CardText>
            </CardBody>
          </Card>
        </Col>

        <Col md={4} sm={6}>
          <Card className="shadow-sm dashboard-card">
            <CardBody>
              <CardTitle tag="h6" className="text-muted">
                Active Sessions
              </CardTitle>
              <CardText className="display-6 fw-semibold">32</CardText>
            </CardBody>
          </Card>
        </Col>

        <Col md={4} sm={6}>
          <Card className="shadow-sm dashboard-card">
            <CardBody>
              <CardTitle tag="h6" className="text-muted">
                New Users (30d)
              </CardTitle>
              <CardText className="display-6 fw-semibold">18</CardText>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
