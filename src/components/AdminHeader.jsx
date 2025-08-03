import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';   // enables navbar toggler
import 'bootstrap/dist/css/bootstrap.min.css';

export default function AdminHeader() {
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
        <Link className="navbar-brand fw-bold text-warning" to="/admin">
          🍽 Elysian Bites Admin
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#adminNav"
          aria-controls="adminNav"
          aria-expanded="false"
          aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="adminNav">
          <ul className="navbar-nav">
            <li className="nav-item"><Link className="nav-link" to="/admin">Dashboard</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/admin/menu">Menu</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/admin/orders">Orders</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/admin/reservations">Reservations</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/admin/promotions">Promotions</Link></li>

            {/* Logout */}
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