import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryProvider } from './providers/QueryProvider';
import { AntdProvider } from './providers/AntdProvider';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryProvider>
      <AntdProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </AntdProvider>
    </QueryProvider>
  </StrictMode>
);
