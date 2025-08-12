import React from 'react';

export default function ReportTable({ reports }) {
  return (
    <div className="card">
      <div className="card-body p-0">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th></th>
              <th>ID</th>
              <th>Report Name</th>
              <th>Category</th>
              <th>File Type</th>
              <th>Status</th>
              <th>View/Download</th>
            </tr>
          </thead>
          <tbody>
            {reports.map(r => (
              <tr key={r.id}>
                <td><input type="radio" name="selected" /></td>
                <td>{r.id}</td>
                <td>{r.name}</td>
                <td>{r.category}</td>
                <td>{r.fileType}</td>
                <td><span className="badge bg-success">{r.status}</span></td>
                <td>
                  <button className="btn btn-link btn-sm" title="View"><i className="bi bi-eye"></i></button>
                  <button className="btn btn-link btn-sm" title="Download"><i className="bi bi-download"></i></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
