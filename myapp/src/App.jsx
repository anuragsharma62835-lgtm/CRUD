import React from "react";
import { Routes, Route } from 'react-router-dom'
import Form from "./Form";
import User from "./User";
import Edit from "./edit";
import Login from "./Login";
import ViewPassword from "./ViewPassword";
import Navbar from "./Navbar";
import Footer from "./Footer";
import './home.css';

function App() {

  return (
    <>
      <div className="layout">
        <Navbar />
        <main className="content">
          <Routes>
            <Route path="/" element={<Form />} />
            <Route path="/login" element={<Login />} />
            <Route path="/home" element={<User />} />
            <Route path="/edit/:id" element={<Edit />} />
            <Route path="/viewPassword/:id" element={<ViewPassword />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App