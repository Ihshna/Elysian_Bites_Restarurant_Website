import React, { useState } from 'react';
import axios from 'axios';

export default function ReservationPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: 1,
    message: '',
  });

  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');

    try {
      const res = await axios.post('http://localhost:5000/api/reservations', formData);
      if (res.data.message) {
        setSuccess('Reservation sent successfully!');
        setFormData({
          name: '',
          phone: '',
          email: '',
          date: '',
          time: '',
          guests: 1,
          message: '',
        });
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="container my-5" style={{ maxWidth: '700px' }}>
      <h2 className="text-center mb-4">Book a Table</h2>
      {success && <div className="alert alert-success">{success}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit} className="border rounded p-4 shadow">
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Phone</label>
          <input type="text" name="phone" className="form-control" value={formData.phone} onChange={handleChange} />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} />
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Date</label>
            <input type="date" name="date" className="form-control" value={formData.date} onChange={handleChange} required />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Time</label>
            <input type="time" name="time" className="form-control" value={formData.time} onChange={handleChange} required />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Number of Guests</label>
          <input type="number" name="guests" min="1" className="form-control" value={formData.guests} onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Message (optional)</label>
          <textarea name="message" className="form-control" value={formData.message} onChange={handleChange} />
        </div>

        <button type="submit" className="btn btn-warning w-100">Submit Reservation</button>
      </form>
    </div>
  );
}
