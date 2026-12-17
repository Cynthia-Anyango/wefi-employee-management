
import { useState } from 'react';
import brand from './config/brand';
import './App.css';
import EmployeesPage from './pages/EmployeesPage';

function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  const navigation = [
    { name: 'Dashboard', icon: '▦' },
    { name: 'Employees', icon: '♙' },
  ];

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <h1>{brand.logo.text}<span>.</span></h1>
          <p>{brand.logo.subtitle}</p>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">WORKSPACE</p>

          <nav>
            {navigation.map((item) => (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? 'active' : ''
                }`}
                onClick={() => setActivePage(item.name)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="admin-avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <span>System Admin</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / {activePage}</p>
            <h2>{activePage}</h2>
          </div>

          <div className="topbar-right">
            <span className="status-dot"></span>
            <span>System Online</span>
          </div>
        </header>

        <section className="page-content">
          {activePage === 'Dashboard' ? (
            <>
              <div className="welcome-section">
                <div>
                  <h3>Welcome back, Administrator</h3>
                  <p>Here's an overview of your employee management system.</p>
                </div>
                <span className="date-label">OVERVIEW</span>
              </div>

              <div className="stats-grid">
                <article className="stat-card">
                  <div className="stat-heading">
                    <span>Total Employees</span>
                    <span className="stat-icon">♙</span>
                  </div>
                  <h3>—</h3>
                  <p>Employee records</p>
                </article>

                <article className="stat-card">
                  <div className="stat-heading">
                    <span>Departments</span>
                    <span className="stat-icon gold">▤</span>
                  </div>
                  <h3>—</h3>
                  <p>Across the organisation</p>
                </article>

                <article className="stat-card">
                  <div className="stat-heading">
                    <span>System Status</span>
                    <span className="stat-icon green">✓</span>
                  </div>
                  <h3 className="status-text">Operational</h3>
                  <p>Management dashboard</p>
                </article>
              </div>

              <section className="content-card">
                <div className="card-heading">
                  <div>
                    <h3>Employee Management</h3>
                    <p>Manage and maintain employee records.</p>
                  </div>

                  <button
                    className="primary-button"
                    onClick={() => setActivePage('Employees')}
                  >
                    View Employees →
                  </button>
                </div>

                <div className="empty-state">
                  <div className="empty-icon">♙</div>
                  <h4>Employee directory</h4>
                  <p>
                    Your employee records will appear here once connected
                    to the database.
                  </p>
                </div>
              </section>
            </>
          // ) : (
          //   <section className="content-card">
          //     <div className="card-heading">
          //       <div>
          //         <h3>Employee Directory</h3>
          //         <p>View and manage your organisation's employees.</p>
          //       </div>
          //     </div>

          //     <div className="empty-state">
          //       <div className="empty-icon">♙</div>
          //       <h4>Employee directory</h4>
          //       <p>
          //         Employee records will appear here when the API is connected.
          //       </p>
          //     </div>
          //   </section>
          // )}

         ) : (
            <EmployeesPage />
          )}

          <footer className="page-footer">
            <span>© {new Date().getFullYear()} {brand.fullName}</span>
            <span>Employee Management System</span>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;

