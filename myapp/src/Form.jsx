import React from 'react'
import { useState } from 'react'
import axios from 'axios'


function Form() {
    const [form, setform] = useState({
        name: '',
        email: '',
        password: ''
    })

    const handledata = (e) => {
        const { name, value } = e.target;
        setform((prev) => (
            {
                ...prev,
                [name]: value
            }
        )
        )
    }

    const handlesubmit = async (e) => {
        e.preventDefault();
        const response = await axios.post('http://localhost:3000/create', form);

        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }

        setform({
            name: "",
            email: '',
            password: ''
        })
    }

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
            <h2>fill user details here</h2>

            <form onSubmit={handlesubmit}>
                <input type='text' placeholder='Enter your name' name='name' value={form.name} onChange={handledata} /> <br /><br />
                <input type='email' placeholder='Enter your email' name='email' value={form.email} onChange={handledata} /> <br /><br />
                <input type='password' placeholder='Enter your password' name='password' value={form.password} onChange={handledata} /> <br /><br />
                <button type='submit'>Submit</button>
            </form>
        </div>
    )
}

export default Form
