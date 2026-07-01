import React from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import TradePanel from './TradePanel';

const Dashboard = () => {
  const assets = [
    { name: 'Bitcoin', symbol: 'BTC', price: '$64,230.50', change: '+2.4%', up: true },
    { name: 'Ethereum', symbol: 'ETH', price: '$3,450.20', change: '+1.2%', up: true },
    { name: 'Solana', symbol: 'SOL', price: '$145.80', change: '-0.5%', up: false },
    { name: 'Cardano', symbol: 'ADA', price: '$0.45', change: '+5.1%', up: true },
  ];

  return (
    <div style={{ padding: '0 32px 32px 32px', display: 'flex', gap: '32px' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '32px' }}>
        
        {/* Portfolio Overview */}
        <div className="glass-panel" style={{ padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>Total Portfolio Value</div>
            <div className="text-gradient" style={{ fontSize: '36px', fontWeight: 'bold' }}>$104,230.50</div>
            <div className="flex-row gap-2" style={{ marginTop: '8px' }}>
              <TrendingUp size={16} color="var(--accent-green)" />
              <span className="text-green">+4.23% ($4,230.50)</span>
              <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Today</span>
            </div>
          </div>
          
          <div style={{ width: '150px', height: '60px', position: 'relative' }}>
             {/* Mock mini chart via SVG */}
             <svg viewBox="0 0 100 30" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
               <path d="M0 30 C 20 20, 30 10, 50 15 C 70 20, 80 5, 100 0" fill="none" stroke="var(--accent-cyan)" strokeWidth="3" strokeLinecap="round" style={{ filter: 'drop-shadow(0 4px 6px rgba(0, 242, 254, 0.4))' }} />
             </svg>
          </div>
        </div>

        {/* Assets Grid */}
        <div>
          <h3 style={{ marginBottom: '16px' }}>Popular Assets</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            {assets.map((asset, i) => (
              <div key={i} className="glass-panel" style={{ padding: '20px', cursor: 'pointer' }}>
                <div className="flex-row justify-between" style={{ marginBottom: '12px' }}>
                  <span style={{ fontWeight: 'bold' }}>{asset.symbol}</span>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{asset.name}</span>
                </div>
                <div style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>{asset.price}</div>
                <div className="flex-row gap-2" style={{ fontSize: '14px', color: asset.up ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                  {asset.up ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  {asset.change}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div className="flex-row justify-between" style={{ marginBottom: '20px' }}>
            <h3 style={{ margin: 0 }}>Recent Activity</h3>
            <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }}>View All</button>
          </div>
          
          <div className="flex-col gap-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex-row justify-between" style={{ paddingBottom: '16px', borderBottom: i !== 2 ? '1px solid var(--border-color)' : 'none' }}>
                <div className="flex-row gap-3">
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Activity size={18} color="var(--accent-cyan)" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>Paper Trade BTC</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>Today, 10:45 AM</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="text-green">+0.05 BTC</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>Filled</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Right Side Trade Panel */}
      <div style={{ width: '340px' }}>
        <TradePanel />
      </div>
    </div>
  );
};

export default Dashboard;
