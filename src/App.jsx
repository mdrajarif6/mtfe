import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="app-container animate-fade-in">
      <Sidebar />
      <div className="flex-col">
        <Header />
        <main style={{ flex: 1, overflowY: 'auto' }}>
          <Dashboard />
        </main>
      </div>
    </div>
  );
}

export default App;
