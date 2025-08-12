import React from 'react';

export default function DashboardHome() {
  return (
    <div>
      <div className="card mb-4">
        <div className="card-header d-flex align-items-center">
          <i className="bi bi-journal-text me-2"></i>
          <strong>Latest Report Notifications</strong>
        </div>
        <div className="card-body" style={{ minHeight: 160 }}>
          <p className="text-muted">No new notifications</p>
        </div>
      </div>

      <div className="card">
        <div className="card-header d-flex align-items-center">
          <i className="bi bi-folder2-open me-2"></i>
          <strong>Recently Accessed Reports</strong>
        </div>
        <div className="card-body" style={{ minHeight: 160 }}></div>
      </div>
    </div>
  );
}
