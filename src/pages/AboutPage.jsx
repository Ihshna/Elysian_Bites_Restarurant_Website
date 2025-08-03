import React from 'react';
import heroImg from '../images/hero.jpg';   // reuse the banner image

export default function AboutPage() {
  return (
    <>
      {/* Hero banner reuse */}
      <header
        style={{
          minHeight: '45vh',
          background: `linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.6)), url(${heroImg}) center/cover no-repeat`,
        }}
        className="d-flex align-items-center justify-content-center text-white text-center"
      >
        <h1
          style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '3rem',
            fontWeight: 700,
            letterSpacing: '-1px',
          }}
        >
          About&nbsp;
          <span
            style={{
              fontFamily: 'Great Vibes, cursive',
              color: '#f0c36b',
              fontSize: '3.3rem',
            }}
          >
            Elysian Bites
          </span>
        </h1>
      </header>

      {/* Content */}
      <main className="container my-5" style={{ maxWidth: '900px' }}>
        <section className="mb-5">
          <h2 className="fw-bold mb-3">Our Story</h2>
          <p className="lead lh-lg">
            Founded in 2012 by Chef Amal Perera and hospitality executive Ruwan Jayasuriya, 
            Elysian Bites was born from a love of Sri Lankan flavours
            fused with global techniques. From a cosy 50-seat bistro we grew into a 120-seat
            fine-dining destination tucked in Colombo’s vibrant Arts District.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold mb-3">Our Philosophy</h2>
          <p className="lh-lg">
            We believe every plate should tell a story. That’s why we work directly with
            local farmers, fishermen, and artisans to showcase the freshest produce each season.
            <br />
            <em>
              “Simple ingredients, elevated by passion.”
            </em>
          </p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold mb-3">Accolades</h2>
          <ul className="list-unstyled lh-lg ps-3">
            <li>• <strong>TripAdvisor Travellers’ Choice</strong> (2023, 2024)</li>
            <li>• Featured in <em>Condé Nast Traveller</em> “Top 10 Asia-Pacific Hidden Gems”</li>
            <li>• <strong>Best Fusion Restaurant</strong> – Colombo Dining Awards 2024</li>
          </ul>
        </section>

        <section>
          <h2 className="fw-bold mb-3">Visit Us</h2>
          <p className="lh-lg">
            <strong>Address:</strong> 21 Spice Road, Arts District, Colombo<br />
            <strong>Opening hours:</strong> Tue - Sun  12 pm - 11 pm<br />
            <strong>Phone:</strong> ‪+94 11 234 5678‬
          </p>
        </section>
      </main>
    </>
  );
}
