import React, { useState } from 'react';
import ReportTable from '../components/ReportTable';

const sampleReports = [
  { id: 'ID-1', name: 'Report Name', category: 'AML', fileType: 'PDF', status: 'Generated' },
  { id: 'ID-2', name: 'Report Name', category: 'Risk', fileType: 'PDF', status: 'Generated' },
  { id: 'ID-3', name: 'Report Name', category: 'Customer', fileType: 'PDF', status: 'Generated' },
];

export default function MyBookmarks() {
  const [reports] = useState(sampleReports);

  return (
    <div>
      <h3 className="mb-3">MyBookMarks - USER</h3>

      <div className="row mb-3 g-2 align-items-center">
        <div className="col-md-3">
          <input className="form-control form-control-sm" placeholder="MM/YY -> MM/YY" />
        </div>
        <div className="col-md-2">
          <select className="form-select form-select-sm">
            <option>Category</option>
            <option>AML</option>
            <option>Risk</option>
            <option>Customer</option>
          </select>
        </div>
        <div className="col-md-2">
          <select className="form-select form-select-sm">
            <option>Status</option>
            <option>Generated</option>
          </select>
        </div>

        <div className="col-md-3 ms-auto">
          <div className="input-group input-group-sm">
            <input className="form-control" placeholder="Search Report" />
            <button className="btn btn-outline-secondary"><i className="bi bi-search"></i></button>
          </div>
        </div>
      </div>

      <ReportTable reports={reports} />
    </div>
  );
}
