import React from 'react';
import { Bell, Search } from 'lucide-react';

const Header = () => {
  return (
    <header className="flex-row justify-between" style={{ padding: '24px 32px' }}>
      <div className="glass-panel flex-row gap-2" style={{ padding: '8px 16px', borderRadius: '20px', width: '300px' }}>
        <Search size={18} color="var(--text-secondary)" />
        <input 
          type="text" 
          placeholder="Search markets..." 
          style={{ 
            background: 'transparent', 
            border: 'none', 
            color: 'white', 
            outline: 'none',
            width: '100%',
            fontSize: '14px'
          }} 
        />
      </div>

      <div className="flex-row gap-4">
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Virtual Balance</div>
          <div className="text-gradient" style={{ fontSize: '18px', fontWeight: 'bold' }}>$100,000.00</div>
        </div>
        
        <button className="btn btn-secondary" style={{ padding: '8px', borderRadius: '50%' }}>
          <Bell size={18} />
        </button>

        <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--accent-purple)', overflow: 'hidden', border: '2px solid var(--border-color)' }}>
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User Avatar" style={{ width: '100%', height: '100%' }} />
        </div>
      </div>
    </header>
  );
};

export default Header;
