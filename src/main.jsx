import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// Global styles must load BEFORE any component CSS, so component rules
// (e.g. section margins) can override generic ones like `.container`.
import './styles/index.css';
import App from './App';
import { ROUTER_FUTURE_FLAGS } from './routerConfig';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter future={ROUTER_FUTURE_FLAGS}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
