import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // This must point to your App.jsx file
import './index.css'; // This is fine, even if it's empty now

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    
  </React.StrictMode>,
);