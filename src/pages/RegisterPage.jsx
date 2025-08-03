import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user'
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await axios.post('http://localhost:5000/api/auth/register', formData);
      setMessage('✅ Registered successfully! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError('❌ Registration failed. Email may already be in use.');
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '500px' }}>
      <h3 className="text-center mb-4">Register</h3>
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit} className="border p-4 rounded shadow">
        <input name="name" placeholder="Name" className="form-control mb-3" onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" className="form-control mb-3" onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" className="form-control mb-3" onChange={handleChange} required />
        <select name="role" className="form-select mb-3" value={formData.role} onChange={handleChange}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <button className="btn btn-success w-100">Register</button>
      </form>
    </div>
  );
}

