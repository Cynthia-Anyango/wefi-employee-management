
import { useState } from 'react';
import brand from './config/brand';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  const navigation = [
    { name: 'Dashboard', icon: '▦' },
    { name: 'Employees', icon: '♙' },
  ];

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">{brand.logo.text}</div>
          <div className="brand-subtitle">
            {brand.logo.subtitle}
          </div>
        </div>

        <div className="sidebar-section-label">WORKSPACE</div>

        <nav className="sidebar-navigation">
          {navigation.map((item) => (
            <button
              key={item.name}
              type="button"
              className={`nav-item ${
                activePage === item.name ? 'active' : ''
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-footer-line" />
          <span>WEFI Employee Management</span>
          <span className="sidebar-version">Internal Management Portal</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="topbar-label">WEFI / WORKSPACE</span>
            <h2>{activePage}</h2>
          </div>

          <div className="topbar-profile">
            <div className="profile-avatar">W</div>
            <div className="profile-details">
              <span className="profile-name">Administrator</span>
              <span className="profile-role">System Admin</span>
            </div>
          </div>
        </header>

        <section className="page-content">
          {activePage === 'Dashboard' ? (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">OVERVIEW</span>
                  <h1>Welcome to WEFI</h1>
                  <p>
                    Manage your employee records and workforce information
                    from one place.
                  </p>
                </div>
              </div>

              <div className="stats-grid">
                <article className="stat-card">
                  <div className="stat-card-top">
                    <span className="stat-icon navy">♙</span>
                    <span className="stat-label">WORKFORCE</span>
                  </div>
                  <h3>0</h3>
                  <p>Total employees</p>
                  <span className="stat-note">Employee records</span>
                </article>

                <article className="stat-card">
                  <div className="stat-card-top">
                    <span className="stat-icon gold">▤</span>
                    <span className="stat-label">ORGANISATION</span>
                  </div>
                  <h3>—</h3>
                  <p>Departments</p>
                  <span className="stat-note">Department overview</span>
                </article>

                <article className="stat-card">
                  <div className="stat-card-top">
                    <span className="stat-icon blue">◷</span>
                    <span className="stat-label">RECORDS</span>
                  </div>
                  <h3>—</h3>
                  <p>Employee activity</p>
                  <span className="stat-note">Activity overview</span>
                </article>
              </div>

              <section className="content-card">
                <div className="card-heading">
                  <div>
                    <h2>Employee directory</h2>
                    <p>Your organisation's employee records</p>
                  </div>

                  <button
                    type="button"
                    className="text-button"
                    onClick={() => setActivePage('Employees')}
                  >
                    View employees →
                  </button>
                </div>

                <div className="empty-state">
                  <div className="empty-state-icon">♙</div>
                  <h3>Employee directory</h3>
                  <p>
                    Your employee records will appear here once
                    the directory is connected to the backend.
                  </p>
                  <button
                    type="button"
                    className="primary-button"
                    onClick={() => setActivePage('Employees')}
                  >
                    Open employee directory
                  </button>
                </div>
              </section>
            </>
          ) : (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">WORKFORCE MANAGEMENT</span>
                  <h1>Employees</h1>
                  <p>
                    View, manage and maintain employee information.
                  </p>
                </div>
              </div>

              <section className="content-card">
                <div className="card-heading">
                  <div>
                    <h2>Employee directory</h2>
                    <p>Manage your employee records</p>
                  </div>
                </div>

                <div className="empty-state">
                  <div className="empty-state-icon">♙</div>
                  <h3>Employee records will appear here</h3>
                  <p>
                    The employee directory will display records
                    retrieved from your Spring Boot API.
                  </p>
                </div>
              </section>
            </>
          )}
        </section>

        <footer className="app-footer">
          <span>© {new Date().getFullYear()} WEFI</span>
          <span>Employee Management System</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
