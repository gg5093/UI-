import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import DashboardHome from './pages/DashboardHome';
import MyBookmarks from './pages/MyBookmarks';

export default function App() {
  return (
    <div className="app">
      <Header />
      <div className="container-fluid">
        <div className="row">
          <aside className="col-md-3 col-lg-2 p-0">
            <Sidebar />
          </aside>
          <main className="col-md-9 col-lg-10 p-4">
            <Routes>
              <Route path="/" element={<DashboardHome />} />
              <Route path="/bookmarks" element={<MyBookmarks />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
}
