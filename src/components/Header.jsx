import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Header() {
  const navigate = useNavigate();
  
    const handleLogout = () => {
      const ok = window.confirm('Are you sure you want to logout?');
      if (!ok) return;
  
      localStorage.clear();         
      navigate('/');                 
    };

  return (
<nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">
      <div className="container-fluid">

        {/*  Brand with gold script tagline  */}
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.75rem', fontWeight: 700, color: '#cda434' }}>
            Elysian&nbsp;Bites
          </span>
          <span style={{ fontFamily: 'Great Vibes, cursive', fontSize: '2rem', color: '#b08528' }}>
            
          </span>
          <small className="ms-2 d-none d-md-inline"
                 style={{ fontFamily: 'Great Vibes, cursive', color: '#b08528', fontSize: '1.05rem' }}>
            Fine&nbsp;Dining
          </small>
        </Link>

        {/*  Mobile toggler  */}
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span className="navbar-toggler-icon" />
        </button>

        {/*  Centered nav links  */}
        <div className="collapse navbar-collapse justify-content-center" id="mainNav">
          <ul className="navbar-nav gap-lg-4 fw-semibold"
              style={{ fontFamily: 'Playfair Display, serif', fontSize: '1rem' }}>
            <li className="nav-item"><Link to="/"           className="nav-link">Home</Link></li>
            <li className="nav-item"><Link to="/menu"       className="nav-link">Menu</Link></li>
            <li className="nav-item"><Link to="/reservations" className="nav-link">Reservations</Link></li>
            <li className="nav-item"><Link to="/order"      className="nav-link">Order&nbsp;Online</Link></li>
            <li className="nav-item"><Link to="/about"      className="nav-link">About</Link></li>
            <li className="nav-item">
              <button
                className="btn btn-sm btn-outline-warning ms-lg-3 mt-2 mt-lg-0"
                onClick={handleLogout}>
                Logout
              </button>
            </li>
          </ul>
        </div>
        
        </div>
      
    </nav>
            
  );
}