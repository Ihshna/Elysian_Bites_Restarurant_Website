import React from 'react';
import { Link } from 'react-router-dom';
import PromotionList from '../components/PromotionList';
import MenuDisplay from '../components/Menu';
import heroImg from '../images/hero.jpg';

export default function HomePage() {
  return (
    <div>

      
      <div
        className="text-white d-flex align-items-center justify-content-center text-center"
        style={{
          minHeight: '90vh',
          background: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.6)), url(${heroImg}) center/cover no-repeat`,
        }}
      >
        <div className="container animate__animated animate__fadeInDown">
  <h1 className="mb-4 text-white text-center">
  <div
    style={{
      fontFamily: 'Playfair Display, serif',
      fontSize: '3.5rem',
      fontWeight: 'bold',
      letterSpacing: '-1px',
    }}
  >
    Welcome to
  </div>
  <div
    style={{
      fontFamily: 'Great Vibes, cursive',
      fontSize: '6rem',
      color: '#f0c36b',
      marginTop: '-0.0em',
    }}
  >
    Elysian Bites
  </div>
</h1>

          <p className="lead mb-4" style={{ fontFamily: 'sans-serif', fontSize: '1.5rem' }}>
  Experience culinary excellence in an atmosphere of refined elegance.
</p>


          <Link
            to="/login"
            className="btn btn-warning btn-lg px-4 me-3 rounded-pill shadow-sm"
          >
            Make a reservation
          </Link>
          <Link
            to="/menu"
            className="btn btn-outline-light btn-lg px-4 rounded-pill shadow-sm"
          >
            Explore Menu
          </Link>
        </div>
      </div>

      
      <section className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="display-5 fw-bold text-dark mb-4">Current Promotions</h2>
          <PromotionList />
        </div>
      </section>

      
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="display-5 fw-bold text-dark mb-4">Chef’s Featured Dishes</h2>
          <MenuDisplay limit={3} />
          <Link to="/menu" className="btn btn-outline-primary mt-4 rounded-pill px-4">
            View Full Menu
          </Link>
        </div>
      </section>

    </div>
  );
}