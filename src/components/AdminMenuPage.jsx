import React, { useState } from 'react';
import axios from 'axios';

export default function AdminMenuPage({ onUpload }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
  });

  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const data = new FormData();
    for (const key in formData) {
      data.append(key, formData[key]);
    }
    if (image) {
      data.append('image', image);
    }

    try {
      await axios.post('http://localhost:5000/api/menu', data);
      setMessage('Menu item added successfully');
      setFormData({
        name: '',
        description: '',
        price: '',
        category: '',
      });
      setImage(null);
      if (onUpload) onUpload(); 
    } catch (err) {
      setMessage('Failed to upload item');
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: '600px' }}>
      <h4 className="mb-3">Add Menu Item</h4>
      {message && <div className="alert alert-info">{message}</div>}

      <form onSubmit={handleSubmit} encType="multipart/form-data" className="border p-4 rounded shadow">
        <div className="mb-3">
          <label className="form-label">Dish Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            name="description"
            className="form-control"
            value={formData.description}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Price ($)</label>
            <input
              type="number"
              name="price"
              className="form-control"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Category</label>
            <input
              type="text"
              name="category"
              className="form-control"
              placeholder="Starter / Main / Dessert"
              value={formData.category}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="form-label">Upload Image</label>
          <input
            type="file"
            className="form-control"
            accept="image/*"
            onChange={handleImageChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-success w-100">Add to Menu</button>
      </form>
    </div>
  );
}