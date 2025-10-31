import React from 'react';
import './Dashboard.css';

function Dashboard({ patients }) {
  const totalPatients = patients.length;
  const criticalPatients = patients.filter(p => p.condition === 'Critical').length;
  const stablePatients = patients.filter(p => p.condition === 'Stable').length;
  const totalAlerts = patients.reduce((sum, p) => sum + p.alerts.length, 0);

  const stats = [
    {
      label: 'Total Patients',
      value: totalPatients,
      icon: '👥',
      color: '#0066FF'
    },
    {
      label: 'Critical',
      value: criticalPatients,
      icon: '⚠️',
      color: '#FF4444'
    },
    {
      label: 'Stable',
      value: stablePatients,
      icon: '✓',
      color: '#00C853'
    },
    {
      label: 'Active Alerts',
      value: totalAlerts,
      icon: '🔔',
      color: '#FF9800'
    }
  ];

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Overview</h2>
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card" style={{ borderLeftColor: stat.color }}>
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
