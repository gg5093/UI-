import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <div className="sidebar bg-light p-3 h-100">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <strong>Quick Access</strong>
        <i className="bi bi-pencil"></i>
      </div>

      <nav className="nav flex-column mb-4">
        <NavLink to="/" className="nav-link">All Reports <i className="bi bi-file-earmark-text ms-2"></i></NavLink>
        <a className="nav-link" href="#settings">Settings <i className="bi bi-gear ms-2" /></a>
        <a className="nav-link" href="#recent">Recent <i className="bi bi-clock ms-2" /></a>
        <a className="nav-link" href="#generate">Generate New <i className="bi bi-graph-up ms-2" /></a>
      </nav>

      <div className="categories card p-3">
        <h6>Categories</h6>
        <div className="form-check">
          <input className="form-check-input" type="checkbox" id="aml" />
          <label className="form-check-label" htmlFor="aml">AML Reports</label>
        </div>
        <div className="form-check">
          <input className="form-check-input" type="checkbox" id="risk" />
          <label className="form-check-label" htmlFor="risk">Risk Reports</label>
        </div>
        <div className="form-check">
          <input className="form-check-input" type="checkbox" id="customer" />
          <label className="form-check-label" htmlFor="customer">Customer Reports</label>
        </div>
      </div>
    </div>
  );
}
