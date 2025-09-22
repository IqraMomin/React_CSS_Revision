import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import {Navbar,Button} from 'react-bootstrap';

function NavigationBar() {
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#home">React</Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link href="#home">Home</Nav.Link>
          <Nav.Link href="#home">Components</Nav.Link>
          <Nav.Link href="#pricing">JSX</Nav.Link>
        </Nav>
        <Button variant='outline-info'>Sign Up</Button>
        <Button variant='outline-info'>Login</Button>
      </Container>
    </Navbar>

  );
}

export default NavigationBar;