import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState([]);

  /* fetch all reservations once */
  useEffect(() => {
    axios
      .get('http://localhost:5000/api/reservations')
      .then((res) => setReservations(res.data))
      .catch((err) => console.error('Error loading reservations', err));
  }, []);

  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4">Upcoming Reservations</h2>

      {reservations.length === 0 ? (
        <p className="text-muted text-center">No reservations yet.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle shadow-sm">
            <thead className="table-light text-center">
              <tr>
                <th>#</th>
                <th>Name / Phone</th>
                <th>Email</th>
                <th>Date &amp; Time</th>
                <th>Guests</th>
                <th>Message</th>
                <th>Booked&nbsp;At</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((rsv, idx) => (
                <tr key={rsv._id}>
                  <td className="text-center fw-bold">{idx + 1}</td>

                  <td>
                    <strong>{rsv.name}</strong>
                    <br />
                    <small className="text-muted">{rsv.phone}</small>
                  </td>

                  <td className="text-nowrap">{rsv.email || '-'}</td>

                  <td className="text-center">
                    {new Date(rsv.date).toLocaleDateString()} <br />
                    {rsv.time}
                  </td>

                  <td className="text-center">{rsv.guests}</td>

                  <td style={{ maxWidth: 180 }}>
                    <small>{rsv.message || '_'}</small>
                  </td>

                  <td className="small text-muted text-center">
                    {new Date(rsv.createdAt).toLocaleString()}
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
