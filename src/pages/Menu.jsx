import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Modal, Button } from 'react-bootstrap';
import '../styles/hoverZoom.css';          

export default function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [show, setShow] = useState(false);

  /* fetch menu items once */
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/menu');
        setMenuItems(res.data);
      } catch (err) {
        console.error('Failed to fetch menu', err);
      }
    })();
  }, []);

  /* modal helpers */
  const handleReadMore = (item) => {
    setSelectedItem(item);
    setShow(true);
  };
  const handleClose = () => {
    setShow(false);
    setSelectedItem(null);
  };

  return (
    <div className="container my-5 text-center">
      <h2 className="mb-5 fw-bold">View Our Menu</h2>

      <div className="row justify-content-center">
        {menuItems.length === 0 ? (
          <p>No menu items available.</p>
        ) : (
          menuItems.map((item) => (
            <div key={item._id} className="col-md-3 col-sm-6 mb-4">
              {/* CARD */}
              <div className="card border-0 menu-card">
                <img
                  src={`http://localhost:5000${item.image}`}
                  alt={item.name}
                  className="rounded-circle mx-auto d-block"
                  style={{
                    width: '140px',
                    height: '140px',
                    objectFit: 'cover',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                  }}
                />
                <h5 className="mt-3 text-uppercase">{item.name}</h5>

                <button
                  className="btn mt-2"
                  style={{
                    backgroundColor: '#fbc531',
                    color: '#000',
                    borderRadius: '20px',
                    padding: '8px 20px',
                    fontWeight: '500',
                    fontSize: '0.9rem',
                  }}
                  onClick={() => handleReadMore(item)}
                >
                  READ MORE
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ─── MODAL ─── */}
      {selectedItem && (
        <Modal show={show} onHide={handleClose} centered>
          <Modal.Header closeButton>
            <Modal.Title>{selectedItem.name}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p><strong>Description :</strong> {selectedItem.description}</p>
            <p><strong>Price :</strong> Rs.{selectedItem.price}</p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Close</Button>
          </Modal.Footer>
        </Modal>
      )}
    </div>
  );
}

