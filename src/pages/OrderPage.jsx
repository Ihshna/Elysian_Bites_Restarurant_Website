import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap-icons/font/bootstrap-icons.css';
import VoiceOrder from '../components/VoiceOrder';   // <-- mic component

export default function OrderPage() {
  /* ------------------ state ------------------ */
  const [menu, setMenu]   = useState([]);   // all dishes from DB
  const [cart, setCart]   = useState([]);   // items user selected
  const [total, setTotal] = useState(0);
  const [success, setSuccess] = useState('');

  const [form, setForm] = useState({
    name: '', phone: '',
    orderType: 'takeaway',
    paymentMethod: 'counter',
    address: '', notes: ''
  });

  /* ------------ fetch full menu once ------------ */
  useEffect(() => {
    axios.get('http://localhost:5000/api/menu')
      .then(r => setMenu(r.data))
      .catch(err => console.error(err));
  }, []);

  /* ------------- recalc total when cart changes ------------- */
  useEffect(() => {
    const t = cart.reduce((sum, it) => sum + it.price * it.qty, 0);
    setTotal(t);
  }, [cart]);

  /* ------------------ cart helpers ------------------ */
  const addToCart = (item) =>
    setCart(prev => {
      const hit = prev.find(i => i._id === item._id);
      return hit
        ? prev.map(i => i._id === item._id ? { ...i, qty: i.qty + 1 } : i)
        : [...prev, { ...item, qty: 1 }];
    });

  const changeQty = (id, qty) =>
    qty > 0 && setCart(prev => prev.map(i => i._id === id ? { ...i, qty } : i));

  const removeItem = (id) =>
    setCart(prev => prev.filter(i => i._id !== id));

  const handleForm = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* ------------- NEW: handle voice transcript ------------- */
  const handleVoiceInput = (spoken) => {
    const low = spoken.toLowerCase();
    const found = menu.filter(m => low.includes(m.name.toLowerCase()));
    if (!found.length) {
      alert('No matching menu items found in your voice input.');
      return;
    }
    found.forEach(addToCart);
  };

  /* ------------------ submit order ------------------ */
  const placeOrder = async (e) => {
    e.preventDefault();
    if (!cart.length) return alert('Please add at least one item.');

    const payload = {
      ...form,
      items: cart.map(({ _id, name, price, qty }) => ({
        itemId: _id, name, price, qty
      })),
      total
    };

    try {
      await axios.post('http://localhost:5000/api/orders', payload);
      setSuccess('Order placed! Have a delicious day 😊');
      setCart([]); setTotal(0);
      setForm({ name:'', phone:'', orderType:'takeaway', paymentMethod:'counter', address:'', notes:'' });
    } catch (err) {
      console.error(err);
      alert('Order failed – please try again');
    }
  };

  /* ------------------------ UI ------------------------ */
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Place Your Order</h2>

      {success && <div className="alert alert-success text-center">{success}</div>}

      <div className="row">
        {/* --------- LEFT: Menu list --------- */}
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h4 className="text-primary mb-3">Menu</h4>
          <div className="row">
            {menu.map(item => (
              <div key={item._id} className="col-sm-6 mb-3">
                <div
                  className="card p-2 shadow-sm menu-card"
                  style={{ cursor: 'pointer' }}
                  onClick={() => addToCart(item)}
                >
                  <img
                    src={`http://localhost:5000${item.image}`}
                    alt={item.name}
                    className="rounded-circle mx-auto d-block"
                    style={{ width: 80, height: 80, objectFit: 'cover' }}
                  />
                  <div className="text-center mt-2">
                    <small className="d-block fw-bold">{item.name}</small>
                    <small className="text-muted">Rs. {item.price}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --------- RIGHT: Cart & form --------- */}
        <div className="col-lg-6">
          {/* voice button */}
          <VoiceOrder onResult={handleVoiceInput} /><br></br>
          <h4 className="text-success mb-3">Selected Items</h4>

          

          {/* cart table */}
          {cart.length ? (
            <table className="table table-sm align-middle mt-3">
              <thead>
                <tr>
                  <th>Dish</th><th style={{ width: 80 }}>Qty</th><th>Price</th><th></th>
                </tr>
              </thead>
              <tbody>
                {cart.map(it => (
                  <tr key={it._id}>
                    <td>{it.name}</td>
                    <td>
                      <input
                        type="number"
                        min="1"
                        className="form-control form-control-sm"
                        value={it.qty}
                        onChange={e => changeQty(it._id, parseInt(e.target.value || 1, 10))}
                      />
                    </td>
                    <td>Rs. {it.price * it.qty}</td>
                    <td>
                      <i
                        className="bi bi-trash text-danger"
                        role="button"
                        onClick={() => removeItem(it._id)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-muted">No items selected.</p>
          )}

          {/* total */}
          <h5 className="fw-bold text-danger text-end me-2">
            Total: Rs. {total}
          </h5>

          {/* order form */}
          <form onSubmit={placeOrder} className="border p-3 rounded bg-light">
            <input
              name="name"
              className="form-control mb-2"
              placeholder="Your Name"
              value={form.name}
              onChange={handleForm}
              required
            />
            <input
              name="phone"
              className="form-control mb-2"
              placeholder="Phone"
              value={form.phone}
              onChange={handleForm}
              required
            />

            {/* order type */}
            <div className="mb-2">
              <label className="fw-bold me-3">Order Type:</label>
              {['takeaway', 'delivery'].map(opt => (
                <label key={opt} className="form-check form-check-inline">
                  <input
                    type="radio"
                    name="orderType"
                    value={opt}
                    checked={form.orderType === opt}
                    onChange={handleForm}
                    className="form-check-input"
                  />
                  <span className="form-check-label text-capitalize">{opt}</span>
                </label>
              ))}
            </div>

            {form.orderType === 'delivery' && (
              <input
                name="address"
                className="form-control mb-2"
                placeholder="Delivery Address"
                value={form.address}
                onChange={handleForm}
                required
              />
            )}

            {/* payment */}
            <div className="mb-2">
              <label className="fw-bold me-3">Payment:</label>
              {form.orderType === 'takeaway' ? (
                <label className="form-check form-check-inline">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="counter"
                    checked={form.paymentMethod === 'counter'}
                    onChange={handleForm}
                    className="form-check-input"
                  />
                  <span className="form-check-label">Pay at Counter</span>
                </label>
              ) : (
                <label className="form-check form-check-inline">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={form.paymentMethod === 'cod'}
                    onChange={handleForm}
                    className="form-check-input"
                  />
                  <span className="form-check-label">Cash on Delivery</span>
                </label>
              )}
            </div>

            <textarea
              name="notes"
              rows="2"
              className="form-control mb-3"
              placeholder="Notes (optional)"
              value={form.notes}
              onChange={handleForm}
            />

            <button className="btn btn-primary w-100" disabled={!cart.length}>
              Place Order
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}