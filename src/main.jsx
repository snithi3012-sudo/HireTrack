import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { HireTrackProvider } from './context/HireTrackContext';
import './styles/global.css';
ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><BrowserRouter><HireTrackProvider><App /></HireTrackProvider></BrowserRouter></React.StrictMode>);