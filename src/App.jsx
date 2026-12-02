// These Allow for this file to use code from other files and from react bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Read from './components/Read';
import Create from './components/Create';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <div className="guild-app">
      <BrowserRouter>
        <Navbar expand="md" className="guild-nav">
          <Container className="guild-nav-inner">
            <Navbar.Brand as={Link} to="/" className="guild-brand">
              <span className="guild-sigil" aria-hidden="true" />
              <span>Wayfarer's Ledger</span>
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="guild-navigation" aria-label="Toggle navigation" />
            <Navbar.Collapse id="guild-navigation">
              <Nav className="guild-links ms-auto">
                <Nav.Link as={Link} to="/bounties">Bounty Board</Nav.Link>
                <Nav.Link as={Link} to="/create">Post a Contract</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
        <main className="guild-main">
          <Routes>
            <Route path="/" element={<Read />} />
            <Route path="/create" element={<Create />} />
            <Route path="/bounties" element={<Read />} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  )
}

export default App