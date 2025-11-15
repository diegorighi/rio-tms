import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// AIDEV-NOTE: Main entry point for the React application with StrictMode enabled for development warnings
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);