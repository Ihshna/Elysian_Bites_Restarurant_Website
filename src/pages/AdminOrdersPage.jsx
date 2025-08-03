import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/orders')
      .then(res => setOrders(res.data))
      .catch(err => console.error('Error loading orders', err));
  }, []);

  return (
    <div className="container my-5">
      <h2 className="mb-4 fw-bold text-center">Customer Orders</h2>

      {orders.length === 0 ? (
        <p className="text-muted text-center">No orders placed yet.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover table-sm align-middle shadow-sm">
            <thead className="table-light text-center">
              <tr>
                <th>#</th>
                <th>Name / Phone</th>
                <th>Items</th>
                <th>Total (Rs.)</th>
                <th>Type / Payment</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, idx) => (
                <tr key={order._id}>
                  <td className="text-center fw-bold">{idx + 1}</td>
                  <td>
                    <strong>{order.name}</strong><br />
                    <small className="text-muted">{order.phone}</small>
                  </td>
                  <td>
                    <ul className="mb-0 ps-3">
                      {order.items.map((item, i) => (
                        <li key={i}>
                          {item.name} — {item.qty} × Rs.{item.price}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="text-end text-success fw-semibold">Rs. {order.total}</td>
                  <td className="text-center">
                    <span className="badge bg-primary text-light me-1">{order.orderType}</span>
                    <span className="badge bg-warning text-dark">{order.paymentMethod}</span>
                  </td>
                  <td className="text-center text-muted small">
                    {new Date(order.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

