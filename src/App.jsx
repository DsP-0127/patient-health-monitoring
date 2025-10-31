import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import PatientList from './components/PatientList';
import PatientDetail from './components/PatientDetail';
import { patients } from './data/mockData';
import './App.css';

function App() {
  const [selectedPatient, setSelectedPatient] = useState(null);

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        {selectedPatient ? (
          <PatientDetail 
            patient={selectedPatient} 
            onBack={() => setSelectedPatient(null)} 
          />
        ) : (
          <>
            <Dashboard patients={patients} />
            <PatientList 
              patients={patients} 
              onSelectPatient={setSelectedPatient} 
            />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
