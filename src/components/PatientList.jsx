import React from 'react';
import './PatientList.css';

function PatientList({ patients, onSelectPatient }) {
  const getConditionClass = (condition) => {
    return `condition-badge ${condition.toLowerCase()}`;
  };

  return (
    <div className="patient-list">
      <h2 className="section-title">Patient List</h2>
      <div className="patient-grid">
        {patients.map((patient) => (
          <div 
            key={patient.id} 
            className="patient-card"
            onClick={() => onSelectPatient(patient)}
          >
            <div className="patient-header">
              <div className="patient-avatar">
                {patient.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="patient-info">
                <h3 className="patient-name">{patient.name}</h3>
                <p className="patient-meta">
                  {patient.age} yrs • {patient.gender} • Room {patient.roomNumber}
                </p>
              </div>
              <span className={getConditionClass(patient.condition)}>
                {patient.condition}
              </span>
            </div>
            
            <div className="vitals-summary">
              <div className="vital-item">
                <span className="vital-icon">❤️</span>
                <span className="vital-value">{patient.vitals.heartRate}</span>
                <span className="vital-unit">bpm</span>
              </div>
              <div className="vital-item">
                <span className="vital-icon">🌡️</span>
                <span className="vital-value">{patient.vitals.temperature}</span>
                <span className="vital-unit">°F</span>
              </div>
              <div className="vital-item">
                <span className="vital-icon">💨</span>
                <span className="vital-value">{patient.vitals.oxygenLevel}</span>
                <span className="vital-unit">%</span>
              </div>
            </div>

            {patient.alerts.length > 0 && (
              <div className="alerts-summary">
                {patient.alerts.map((alert, index) => (
                  <span key={index} className="alert-badge">{alert}</span>
                ))}
              </div>
            )}

            <div className="patient-footer">
              <span className="last-updated">Updated {patient.lastUpdated}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PatientList;
