import React from 'react';
import './PatientDetail.css';

function PatientDetail({ patient, onBack }) {
  const vitalsList = [
    {
      label: 'Heart Rate',
      value: patient.vitals.heartRate,
      unit: 'bpm',
      icon: '❤️',
      normal: '60-100 bpm'
    },
    {
      label: 'Blood Pressure',
      value: patient.vitals.bloodPressure,
      unit: 'mmHg',
      icon: '💉',
      normal: '120/80 mmHg'
    },
    {
      label: 'Temperature',
      value: patient.vitals.temperature,
      unit: '°F',
      icon: '🌡️',
      normal: '97.0-99.0 °F'
    },
    {
      label: 'Oxygen Level',
      value: patient.vitals.oxygenLevel,
      unit: '%',
      icon: '💨',
      normal: '95-100%'
    },
    {
      label: 'Respiratory Rate',
      value: patient.vitals.respiratoryRate,
      unit: 'breaths/min',
      icon: '🫁',
      normal: '12-20 breaths/min'
    }
  ];

  return (
    <div className="patient-detail">
      <button className="back-button" onClick={onBack}>
        ← Back to List
      </button>
      
      <div className="detail-header">
        <div className="detail-avatar">
          {patient.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div className="detail-info">
          <h1 className="detail-name">{patient.name}</h1>
          <div className="detail-meta">
            <span>{patient.age} years old</span>
            <span>•</span>
            <span>{patient.gender}</span>
            <span>•</span>
            <span>Room {patient.roomNumber}</span>
          </div>
          <span className={`condition-badge ${patient.condition.toLowerCase()}`}>
            {patient.condition}
          </span>
        </div>
      </div>

      {patient.alerts.length > 0 && (
        <div className="alerts-section">
          <h3>⚠️ Active Alerts</h3>
          <div className="alerts-list">
            {patient.alerts.map((alert, index) => (
              <div key={index} className="alert-item">
                {alert}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="vitals-section">
        <h3>Vital Signs</h3>
        <div className="vitals-grid">
          {vitalsList.map((vital, index) => (
            <div key={index} className="vital-card">
              <div className="vital-header">
                <span className="vital-icon-large">{vital.icon}</span>
                <span className="vital-label">{vital.label}</span>
              </div>
              <div className="vital-value-large">
                {vital.value} <span className="vital-unit-large">{vital.unit}</span>
              </div>
              <div className="vital-normal">Normal: {vital.normal}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="update-info">
        Last updated: {patient.lastUpdated}
      </div>
    </div>
  );
}

export default PatientDetail;
