// Import React
import React from "react";

// Import Bootstrap components
import { Navbar, Nav, Container, Card, Button, Form, Row, Col } from "react-bootstrap";

// Main App Component
function App() {

  return (
    <>
      {/* React Fragment prevents unnecessary DOM elements */}

      <div className="App">

        {/* Navigation Bar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#">React Bootstrap Project</Navbar.Brand>

            <Navbar.Toggle aria-controls="basic-navbar-nav" />

            <Navbar.Collapse>
              <Nav className="me-auto">
                <Nav.Link href="#">Home</Nav.Link>
                <Nav.Link href="#">Services</Nav.Link>
                <Nav.Link href="#">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>

          </Container>
        </Navbar>


        {/* Page Heading */}
        <Container className="mt-4">
          <h1 className="text-center">My React Bootstrap App</h1>
        </Container>


        {/* Bootstrap Form */}
        <Container className="mt-4">

          <Form>

            <Row>

              {/* Name Field */}
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your name" />
                </Form.Group>
              </Col>

              {/* Email Field */}
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" placeholder="Enter your email" />
                </Form.Group>
              </Col>

            </Row>

            {/* Message Field */}
            <Form.Group className="mb-3">
              <Form.Label>Message</Form.Label>
              <Form.Control as="textarea" rows={3} />
            </Form.Group>

            {/* Submit Button */}
            <Button variant="primary">Submit</Button>

          </Form>

        </Container>


        {/* Cards Section */}
        <Container className="mt-5">

          <Row>

            {/* Card 1 */}
            <Col md={4}>
              <Card>
                <Card.Img variant="top" src="https://picsum.photos/300/200" />
                <Card.Body>
                  <Card.Title>Card One</Card.Title>
                  <Card.Text>
                    Example of a React Bootstrap card.
                  </Card.Text>
                  <Button variant="primary">Learn More</Button>
                </Card.Body>
              </Card>
            </Col>


            {/* Card 2 */}
            <Col md={4}>
              <Card>
                <Card.Img variant="top" src="https://picsum.photos/301/200" />
                <Card.Body>
                  <Card.Title>Card Two</Card.Title>
                  <Card.Text>
                    React Bootstrap components make UI faster.
                  </Card.Text>
                  <Button variant="success">Learn More</Button>
                </Card.Body>
              </Card>
            </Col>


            {/* Card 3 */}
            <Col md={4}>
              <Card>
                <Card.Img variant="top" src="https://picsum.photos/302/200" />
                <Card.Body>
                  <Card.Title>Card Three</Card.Title>
                  <Card.Text>
                    Cards are responsive and easy to style.
                  </Card.Text>
                  <Button variant="warning">Learn More</Button>
                </Card.Body>
              </Card>
            </Col>

          </Row>

        </Container>

      </div>
    </>
  );
}

export default App;