export const patients = [
  {
    id: 1,
    name: 'John Smith',
    age: 45,
    gender: 'Male',
    roomNumber: '101',
    condition: 'Stable',
    lastUpdated: '2 mins ago',
    vitals: {
      heartRate: 72,
      bloodPressure: '120/80',
      temperature: 98.6,
      oxygenLevel: 98,
      respiratoryRate: 16
    },
    alerts: []
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    age: 62,
    gender: 'Female',
    roomNumber: '102',
    condition: 'Critical',
    lastUpdated: '1 min ago',
    vitals: {
      heartRate: 105,
      bloodPressure: '145/95',
      temperature: 99.8,
      oxygenLevel: 94,
      respiratoryRate: 22
    },
    alerts: ['High Blood Pressure', 'Elevated Heart Rate']
  },
  {
    id: 3,
    name: 'Michael Brown',
    age: 38,
    gender: 'Male',
    roomNumber: '103',
    condition: 'Stable',
    lastUpdated: '5 mins ago',
    vitals: {
      heartRate: 68,
      bloodPressure: '118/76',
      temperature: 98.2,
      oxygenLevel: 99,
      respiratoryRate: 14
    },
    alerts: []
  },
  {
    id: 4,
    name: 'Emily Davis',
    age: 55,
    gender: 'Female',
    roomNumber: '104',
    condition: 'Moderate',
    lastUpdated: '3 mins ago',
    vitals: {
      heartRate: 88,
      bloodPressure: '135/85',
      temperature: 99.2,
      oxygenLevel: 96,
      respiratoryRate: 18
    },
    alerts: ['Slight Fever']
  },
  {
    id: 5,
    name: 'David Wilson',
    age: 71,
    gender: 'Male',
    roomNumber: '105',
    condition: 'Stable',
    lastUpdated: '4 mins ago',
    vitals: {
      heartRate: 75,
      bloodPressure: '122/82',
      temperature: 98.4,
      oxygenLevel: 97,
      respiratoryRate: 15
    },
    alerts: []
  }
];

export const vitalRanges = {
  heartRate: { min: 60, max: 100, unit: 'bpm' },
  temperature: { min: 97.0, max: 99.0, unit: '°F' },
  oxygenLevel: { min: 95, max: 100, unit: '%' },
  respiratoryRate: { min: 12, max: 20, unit: 'breaths/min' }
};
