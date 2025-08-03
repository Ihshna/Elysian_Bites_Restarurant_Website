import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/hoverZoom.css';         

export default function PromotionPage() {
  const [promos, setPromos] = useState([]);

  /* pull promos once */
  useEffect(() => {
    axios
      .get('http://localhost:5000/api/promotions')
      .then((r) => setPromos(r.data))
      .catch((e) => console.error('Could not load promotions', e));
  }, []);

  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4">Current Promotions</h2>

      {promos.length === 0 ? (
        <p className="text-center text-muted">No promotions active right now. Check back soon!</p>
      ) : (
        <div className="row g-4">
          {promos.map((p) => (
            <div className="col-lg-4 col-md-6" key={p._id}>
              <div
                className="card h-100 shadow-sm promo-card"
                style={{ transition: 'transform 0.35s ease' }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              >
                {p.image && (
                  <img
                    src={`http://localhost:5000${p.image}`}
                    alt={p.title}
                    className="card-img-top"
                    style={{ height: 190, objectFit: 'cover' }}
                  />
                )}

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title text-primary fw-bold">{p.title}</h5>
                  <p className="card-text flex-grow-1">{p.description}</p>
                  {p.validUntil && (
                    <p className="text-end small text-danger mb-0">
                      Valid until: {new Date(p.validUntil).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

