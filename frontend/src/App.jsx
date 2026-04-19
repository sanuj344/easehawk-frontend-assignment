import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import CsvPage from './pages/CsvPage';

const App = () => (
  <BrowserRouter>
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main>
        <Routes>
          <Route path="/"    element={<HomePage />} />
          <Route path="/csv" element={<CsvPage />} />
        </Routes>
      </main>
    </div>

    <Toaster
      position="bottom-right"
      toastOptions={{
        style: {
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: '13px',
          borderRadius: '10px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        },
        success: {
          iconTheme: { primary: '#7c3aed', secondary: '#fff' },
        },
      }}
    />
  </BrowserRouter>
);

export default App;
