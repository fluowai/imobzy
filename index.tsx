import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { TenantProvider } from './contexts/TenantContext';
import { SupabaseInitializer } from './components/SupabaseInitializer';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <TenantProvider>
        <SupabaseInitializer>
          <App />
        </SupabaseInitializer>
      </TenantProvider>
    </BrowserRouter>
  </React.StrictMode>
);
