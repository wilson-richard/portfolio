
import { useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";

export default function NavigationBar() {

  const [expanded, setExpanded] = useState(false);

  return (
    <Navbar
      bg="dark"
      variant="dark"
      expand="lg"
      fixed="top"
      className="navbar"
      expanded={expanded}
      onToggle={setExpanded}
    >
      <Container>

        <Navbar.Brand
          href="#"
          onClick={() => setExpanded(false)}
        >
          <h2>Merry Christmas 🎁</h2>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />

        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">

            <Nav.Link href="#home" onClick={() => setExpanded(false)}>
              Home
            </Nav.Link>

            <Nav.Link href="#achievements" onClick={() => setExpanded(false)}>
              Achievements
            </Nav.Link>

            <Nav.Link href="#about" onClick={() => setExpanded(false)}>
              About
            </Nav.Link>

            <Nav.Link href="#skills" onClick={() => setExpanded(false)}>
              Skills
            </Nav.Link>

            <Nav.Link href="#projects" onClick={() => setExpanded(false)}>
              Projects
            </Nav.Link>

            <Nav.Link href="#contact" onClick={() => setExpanded(false)}>
              Contact
            </Nav.Link>

          </Nav>
        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}
