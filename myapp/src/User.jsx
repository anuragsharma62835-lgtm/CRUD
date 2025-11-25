import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Link, useParams } from 'react-router-dom';
import Navbar from './Navbar';
import Loader from './loader';
import './assets/user.css';


function User() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    // Delay for 3 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);


  useEffect(() => {
    const fetchdata = async () => {
      try {
        const response = await axios.get('http://localhost:3000/home', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        setData(response.data.Details)

      } catch (error) {
        console.log("error fetching users", error);
      }
    }
    fetchdata();
  }, []);

  const handleDelete = async (_id) => {
    try {
      await axios.delete(`http://localhost:3000/user/${_id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      alert('User deleted successfully');
      setData(prev => prev.filter(item => item._id !== _id));

    } catch (error) {
      console.error('Failed to delete user', error);
    }
  };
  const logoutuser = async () => {
    try {
      localStorage.removeItem('token');
      alert('logout successfull');
      navigate('/login');
    } catch (error) {
      console.log('error during logout', error.message);
    }
  }


  if (loading) return <Loader />;

  return (

    <>
      {/* <Navbar /> */}
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        {token ?
          (
            <h2> user details </h2>
          ) : (
            <h2>please login to view user details</h2>
          )}

        {token ? (
          <button onClick={logoutuser}>Logout</button>
        ) : (
          <button onClick={() => navigate('/login')}>Login</button>
        )}


      </div>

      <div
        style={{
          // border: "1px solid blue",
          display: "flex",
          flexWrap: 'wrap',
          gap: "20px",
          padding: "20px",
        }}
      >
        {data.length === 0 && token ? (
          <h1 style={{ textAlign: 'center' }}>no user details found</h1>
        ) : (

          data.map((item) => (
            <div
              key={item._id}
              style={{
                border: "1px solid red",
                width: '220px',
                padding: "10px",
                borderRadius: "8px",
                wordWrap: "break-word",
                overflowWrap: "break-word",
                backgroundColor: "#fafafa",
                boxShadow: "0px 2px 4px rgba(0,0,0,0.1)"
              }}
            >
              <h1 style={{ fontSize: "20px", marginBottom: "5px" }}>Name: {item.name}</h1>
              <h4 style={{ fontSize: "14px", marginBottom: "10px", color: "#333" }}>email: {item.email}</h4>

              <label>viewPassword: </label>
              <Link to={`/viewPassword/${item._id}`} state={{ item: item }} style={{ textDecoration: 'none', color: 'black', cursor: 'default' }}
              >click here</Link>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: "10px"
              }}>
                <Link to={`/edit/${item._id}`}
                  style={{
                    textDecoration: 'none',
                    color: 'black', cursor: 'default'
                  }}>
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(item._id)}
                  style={{
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: "red",
                    cursor: "default"
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))

        )}


      </div>
    </>
  )
}

export default User;
