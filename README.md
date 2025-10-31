# Patient Health Monitoring System

A modern, responsive web application for monitoring patient vital signs and health metrics in real-time. Built with React and Vite, featuring an intuitive interface for healthcare professionals to track patient conditions, view detailed vital signs, and receive alerts.

## Features

- **Real-time Dashboard**: Overview of all patients with key statistics
- **Patient List**: Interactive cards showing patient information and vital signs
- **Detailed Patient View**: Comprehensive view of individual patient health metrics
- **Health Alerts**: Visual indicators for critical conditions and abnormal vitals
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, healthcare-themed interface with smooth animations

## Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite 5
- **Styling**: Custom CSS with CSS Variables
- **Font**: Inter (Google Fonts)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/patient-health-monitoring.git
cd patient-health-monitoring
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

## Deployment

### GitHub Setup

1. Create a new repository on GitHub
2. Push your code:
```bash
git remote add origin https://github.com/YOUR_USERNAME/patient-health-monitoring.git
git branch -M main
git push -u origin main
```

### AWS Amplify Deployment

1. **Sign in to AWS Amplify Console**
   - Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
   - Click "Get Started" under "Amplify Hosting"

2. **Connect Repository**
   - Choose "GitHub" as your repository service
   - Authorize AWS Amplify to access your GitHub account
   - Select your repository: `patient-health-monitoring`
   - Select branch: `main`

3. **Configure Build Settings**
   - Amplify should auto-detect the build settings
   - Verify the build configuration:
     ```yaml
     version: 1
     frontend:
       phases:
         preBuild:
           commands:
             - npm install
         build:
           commands:
             - npm run build
       artifacts:
         baseDirectory: dist
         files:
           - '**/*'
       cache:
         paths:
           - node_modules/**/*
     ```

4. **Deploy**
   - Click "Save and Deploy"
   - Wait for the build and deployment to complete
   - Your app will be available at a URL like: `https://main.d111111abcdef8.amplifyapp.com`

5. **Custom Domain (Optional)**
   - In Amplify Console, go to "Domain management"
   - Add your custom domain
   - Follow the instructions to configure DNS

### Continuous Deployment

Once connected to AWS Amplify, every push to the `main` branch will automatically trigger a new deployment.

## Project Structure

```
patient-health-monitoring/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── Dashboard.jsx
│   │   ├── Dashboard.css
│   │   ├── PatientList.jsx
│   │   ├── PatientList.css
│   │   ├── PatientDetail.jsx
│   │   └── PatientDetail.css
│   ├── data/
│   │   └── mockData.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## Features Breakdown

### Dashboard
- Total patient count
- Critical patients indicator
- Stable patients count
- Active alerts summary

### Patient List
- Patient cards with avatar
- Key vital signs at a glance
- Condition badges (Stable, Critical, Moderate)
- Quick access to detailed view

### Patient Detail View
- Comprehensive vital signs display
- All measurements with normal ranges
- Active alerts section
- Patient demographics

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Customization

### Adding New Patients

Edit `src/data/mockData.js` to add or modify patient data.

### Styling

The application uses CSS variables defined in `src/index.css`. Modify these to change the color scheme:

```css
:root {
  --primary-color: #0066FF;
  --secondary-color: #00C853;
  --danger-color: #FF4444;
  --warning-color: #FF9800;
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## Support

For support, please open an issue in the GitHub repository.
