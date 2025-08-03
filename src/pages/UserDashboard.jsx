import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function UserDashboard() {
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role !== 'user') {
      navigate('/login');
    }
});

  return (
    <div className="text-center mt-5">
      <h2 className="text-primary">Welcome..!</h2>
      <p className="text-muted mb-4">What would you like to do today?</p>

<div className="d-flex justify-content-center gap-4 flex-wrap mt-4">
  {[ 
    { label: "🍽 View Menu", path: "/menu" },
    { label: "📅 Make Reservation", path: "/reservations" },
    { label: "🧾 Order Food", path: "/order" }
  ].map((btn, i) => (
    <button
      key={i}
      className="btn px-4 py-3"
      onClick={() => navigate(btn.path)}
      style={{
        backgroundColor: '#fff',
        color: '#2c3e50',
        border: '2px solid #2c3e50',
        borderRadius: '8px',
        fontWeight: '500',
        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.05)',
        transition: 'background-color 0.3s ease'
      }}
      onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#f8f9fa')}
      onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#fff')}
    >
      {btn.label}
    </button>
  ))}
</div>
    </div>
  );
}