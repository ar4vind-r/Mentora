import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, Settings as SettingsIcon, GraduationCap, Video } from 'lucide-react';
import './App.css';

import Dashboard from './pages/Dashboard';
import Tutor from './pages/Tutor';
import Library from './pages/Library';
import Settings from './pages/Settings';

function Layout() {
  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar glass-panel">
        <div className="sidebar-header">
          <div className="logo-icon">
            <GraduationCap size={22} />
          </div>
          <span className="logo-text">Mentora</span>
        </div>

        <nav className="nav-links">
          <NavItem to="/" icon={<LayoutDashboard size={20} />} label="Overview" />
          <NavItem to="/tutor" icon={<MessageSquare size={20} />} label="AI Tutor" />
          <NavItem to="/library" icon={<Video size={20} />} label="History" />
        </nav>

        <div style={{ marginTop: 'auto' }}>
          <NavItem to="/settings" icon={<SettingsIcon size={20} />} label="Settings" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content glass-panel">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tutor" element={<Tutor />} />
          <Route path="/library" element={<Library />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<div style={{ padding: '2rem' }}>Page not found</div>} />
        </Routes>
      </main>
    </div>
  );
}

function NavItem({ to, icon, label }) {
  return (
    <NavLink to={to} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
      {icon}
      <span>{label}</span>
    </NavLink>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
