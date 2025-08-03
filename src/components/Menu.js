import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/hoverZoom.css';

export default function MenuDisplay({ limit = 6 }) {
  const [dishes, setDishes] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/menu?featured=true&limit=${limit}`)
      .then(res => setDishes(res.data))
      .catch(err => console.error(err));
  }, [limit]);

  if (!dishes.length) return <p className="text-muted">No featured dishes right now.</p>;

  return (
    <div className="row justify-content-center">
      {dishes.map(item => (
        <div key={item._id} className="col-sm-4 col-md-3 mb-4">
          <div className="card border-0 menu-card">
            <img
              src={`http://localhost:5000${item.image}`}
              alt={item.name}
              className="rounded-circle mx-auto d-block"
              style={{ width: 120, height: 120, objectFit: 'cover' }}
            />
            <h6 className="text-center mt-2 fw-bold">{item.name}</h6>
          </div>
        </div>
      ))}
    </div>
  );
}