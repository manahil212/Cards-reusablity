import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';

function MyNavbar() {
  return (
    <>
    <Navbar bg="light" data-bs-theme="light">
        <Container>
          <Nav className="mx-auto gap-5">
            <Link to="/">Home</Link> |{" "}
            <Link to="ShopAll">Shop All</Link> |{" "}
         <Link to="Aboutus">Aboutus</Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
}


export default MyNavbar;