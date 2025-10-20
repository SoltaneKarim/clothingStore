import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from "react-router-dom";
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import { store, persistor } from './store/store.js';
import { getMe } from './utils/api/auth.api.js';

import App from './App.jsx'

import './index.scss'


// Try to restore user from token if present
if (localStorage.getItem('token')) {
  getMe().catch(() => {
    // ignore errors, user stays unauthenticated
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <HashRouter basename='/'>
          <App />
        </HashRouter>
      </PersistGate>
    </Provider>
  </React.StrictMode>,
)
