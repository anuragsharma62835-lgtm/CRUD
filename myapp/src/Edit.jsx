import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`http://localhost:3000/edit/${id}`, form, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });

      setMessage(res.data.message);
      setTimeout(() => navigate('/home'), 2500);
    } catch (error) {
      setMessage(error.response?.data?.Message || "Error updating user");
    }
  };

  return (
    <div>
      <h2>Edit User</h2>
      <form onSubmit={handleSubmit} autoComplete="off">
        <div>
          <label>Name:</label><br />
          <input
            type="text" name="name" value={form.name} onChange={handleChange} autoComplete="off" required />
        </div>
        <div>
          <label>Email:</label><br />
          <input type="email" name="email" value={form.email} onChange={handleChange} autoComplete="off" required />
        </div>
        <div>
          <label>Password:</label><br />
          <input
            type="password" name="password" value={form.password} onChange={handleChange} autoComplete="off" required
          />
        </div>
        <button type="submit">Update</button>
      </form>
      {message && <p style={{ color: 'green', marginTop: '10px' }}>{message}</p>}
    </div>
  );
}

export default Edit;
