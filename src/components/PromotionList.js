import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function PromotionList() {
  const [promos, setPromos] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/promotions')
      .then((res) => setPromos(res.data))
      .catch((err) => console.error('Failed to fetch promotions', err));
  }, []);

  return (
    <div className="text-start mx-auto" style={{ maxWidth: '700px' }}>
      {promos.length === 0 ? (
        <p className="text-muted text-center">No current promotions.</p>
      ) : (
        <ul className="list-group list-group-flush">
          {promos.map((promo) => (
            <li
              key={promo._id}
              className="list-group-item bg-light border-0 px-0"
            >
              <strong className="text-dark">• {promo.title}</strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}