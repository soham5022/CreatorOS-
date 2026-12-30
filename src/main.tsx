import React from 'react';
import ReactDOM from 'react-dom/client';
import { WorkspaceBoundary } from './Profile'
import App from './App';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <WorkspaceBoundary><App /></WorkspaceBoundary>
  </React.StrictMode>
);
