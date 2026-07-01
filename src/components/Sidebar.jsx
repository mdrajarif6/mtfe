import React from 'react';
import { LayoutDashboard, LineChart, Wallet, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="glass-panel" style={{ margin: '16px 0 16px 16px', padding: '24px 16px', display: 'flex', flexDirection: 'column', height: 'calc(100vh - 32px)' }}>
      <div className="flex-row gap-3" style={{ marginBottom: '40px', padding: '0 12px' }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
          T
        </div>
        <h2 className="text-gradient" style={{ margin: 0 }}>TradeMock</h2>
      </div>

      <nav className="flex-col gap-2" style={{ flex: 1 }}>
        <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
        <NavItem icon={<LineChart size={20} />} label="Markets" />
        <NavItem icon={<Wallet size={20} />} label="Portfolio" />
        <NavItem icon={<Settings size={20} />} label="Settings" />
      </nav>

      <div style={{ marginTop: 'auto' }}>
        <NavItem icon={<LogOut size={20} />} label="Logout" />
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active }) => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 16px',
      borderRadius: '12px',
      cursor: 'pointer',
      background: active ? 'rgba(255,255,255,0.1)' : 'transparent',
      color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
      transition: 'all 0.2s',
      fontWeight: 500
    }}
    onMouseEnter={(e) => !active && (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
    onMouseLeave={(e) => !active && (e.currentTarget.style.background = 'transparent')}
    >
      {icon}
      <span>{label}</span>
    </div>
  );
};

export default Sidebar;
