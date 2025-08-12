import React from 'react';
import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header-bar d-flex align-items-center px-4">
      <div className="d-flex align-items-center">
        <div className="logo me-3">
          {/* Replace with <img src={logo} alt="logo" /> if you have one */}
          <div className="brand-text">standard<br/>chartered</div>
        </div>
        <h1 className="page-title mb-0">USER DASHBOARD - HOME PAGE</h1>
      </div>

      <div className="ms-auto d-flex align-items-center">
        <input className="form-control form-control-sm me-3 search-input" placeholder="Search..." />
        <div className="me-3">Username</div>
        <button className="btn btn-outline-secondary btn-sm">Logout</button>
      </div>
    </header>
  );
}
