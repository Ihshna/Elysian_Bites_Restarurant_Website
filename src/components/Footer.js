// client/src/components/Footer.jsx
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Footer() {
  return (
    <footer className="bg-dark text-light text-center py-3 mt-5 border-top border-secondary">
      <div className="container">
        <p className="mb-0 small">
          &copy; {new Date().getFullYear()} <strong className="text-warning">Elysian Bites</strong>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}