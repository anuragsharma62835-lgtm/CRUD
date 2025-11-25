import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Loader from './loader';

function Login() {
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({
        email: '',
        password: ''
    });
    const nav = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:3000/login', form);

            // Save token in localStorage
            if (response.data.AccessToken) {
                localStorage.setItem('token', response.data.AccessToken);
                alert('Login successful!');
                nav('/home');
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Login failed');
        }
    };
    
    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    if (loading) return <Loader />;

    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                height: '54vh',
            }}
        >
            <h2>Login to your account</h2>

            <form onSubmit={handleSubmit} style={{ width: '300px', textAlign: 'center' }}>
                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                    style={{ width: '100%', padding: '8px', margin: '10px 0' }}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    style={{ width: '100%', padding: '8px', margin: '10px 0' }}
                    required
                />
                <button
                    type="submit"
                    style={{
                        width: '320px',
                        padding: '10px',
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                    }}
                >
                    Login
                </button>
            </form>
        </div>
    );
}

export default Login;
