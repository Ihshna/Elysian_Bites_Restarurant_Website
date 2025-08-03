import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function AdminPromotionsPage() {
  const [promos, setPromos] = useState([]);
  const [form, setForm]   = useState({
    title: '', description: '', validUntil: ''
  });
  const [image, setImage] = useState(null);
  const [msg, setMsg]     = useState('');

  /* load promos once */
  useEffect(() => { fetchPromos(); }, []);
  const fetchPromos = () =>
    axios.get('http://localhost:5000/api/promotions')
         .then(r => setPromos(r.data))
         .catch(e => console.error(e));

  /* handle form inputs */
  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* add promotion */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k,v]) => data.append(k,v));
      if (image) data.append('image', image);

      await axios.post('http://localhost:5000/api/promotions', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMsg(' Promotion added!');
      setForm({ title:'', description:'', validUntil:'' });
      setImage(null);
      fetchPromos();
    } catch (err) {
      console.error(err); setMsg(' Failed to add promo');
    }
  };

  /* delete promo */
  const deletePromo = async (id) => {
    if (!window.confirm('Delete this promotion?')) return;
    await axios.delete(`http://localhost:5000/api/promotions/${id}`);
    fetchPromos();
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-center fw-bold">Manage Promotions</h2>

      {msg && <div className="alert alert-info text-center">{msg}</div>}

      {/* Add form */}
      <div className="card shadow-sm mb-5">
        <div className="card-body">
          <h5 className="card-title mb-3">Add New Promotion</h5>

          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <input name="title" className="form-control mb-2" placeholder="Title"
                   value={form.title} onChange={handleChange} required />

            <textarea name="description" className="form-control mb-2"
                      placeholder="Description" rows="2"
                      value={form.description} onChange={handleChange} required />

            <input name="validUntil" type="date" className="form-control mb-2"
                   value={form.validUntil} onChange={handleChange} />

            <input type="file" accept="image/*" className="form-control mb-3"
                   onChange={e => setImage(e.target.files[0])} />

            <button className="btn btn-success w-100">Add Promotion</button>
          </form>
        </div>
      </div>

      {/* List promos */}
      <h5 className="fw-bold mb-3">Current Promotions</h5>
      {promos.length === 0 ? (
        <p className="text-muted">No promotions available.</p>
      ) : (
        <div className="row">
          {promos.map(p => (
            <div key={p._id} className="col-md-4 col-sm-6 mb-4">
              <div className="card h-100 shadow-sm position-relative">
                {p.image && (
                  <img src={`http://localhost:5000${p.image}`}
                       alt={p.title}
                       className="card-img-top"
                       style={{ height:170, objectFit:'cover' }} />
                )}

                <div className="card-body">
                  <h6 className="fw-bold">{p.title}</h6>
                  <p className="small text-muted">{p.description}</p>
                  {p.validUntil && (
                    <p className="small text-danger mb-0">
                      Valid till: {new Date(p.validUntil).toLocaleDateString()}
                    </p>
                  )}
                </div>

                {/* delete icon */}
                <i className="bi bi-trash text-danger position-absolute"
                   style={{ top: 8, right: 10, cursor:'pointer' }}
                   onClick={() => deletePromo(p._id)} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

