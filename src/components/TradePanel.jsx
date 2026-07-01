import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const TradePanel = () => {
  const [tradeType, setTradeType] = useState('buy');

  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="flex-row justify-between">
        <h3 style={{ margin: 0 }}>Quick Trade</h3>
        <div className="flex-row gap-2">
          <div className="live-indicator"></div>
          <span style={{ fontSize: '12px', color: 'var(--accent-green)' }}>Market Open</span>
        </div>
      </div>

      <div className="flex-row" style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '8px', padding: '4px' }}>
        <button 
          style={{ flex: 1, padding: '8px', borderRadius: '6px', border: 'none', background: tradeType === 'buy' ? 'var(--bg-card-hover)' : 'transparent', color: tradeType === 'buy' ? 'var(--accent-green)' : 'var(--text-secondary)', cursor: 'pointer', fontWeight: 600 }}
          onClick={() => setTradeType('buy')}
        >
          Buy
        </button>
        <button 
          style={{ flex: 1, padding: '8px', borderRadius: '6px', border: 'none', background: tradeType === 'sell' ? 'var(--bg-card-hover)' : 'transparent', color: tradeType === 'sell' ? 'var(--accent-red)' : 'var(--text-secondary)', cursor: 'pointer', fontWeight: 600 }}
          onClick={() => setTradeType('sell')}
        >
          Sell
        </button>
      </div>

      <div className="flex-col gap-3">
        <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '16px', border: '1px solid var(--border-color)' }}>
          <div className="flex-row justify-between" style={{ marginBottom: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
            <span>Pay with</span>
            <span>Balance: $100,000.00</span>
          </div>
          <div className="flex-row justify-between">
            <input type="number" placeholder="0.00" style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '24px', width: '60%', outline: 'none' }} />
            <div className="flex-row gap-2 glass-panel" style={{ padding: '6px 12px', cursor: 'pointer', border: 'none', background: 'rgba(255,255,255,0.08)' }}>
              <span style={{ fontWeight: 600 }}>USD</span>
              <ChevronDown size={16} />
            </div>
          </div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '16px', border: '1px solid var(--border-color)' }}>
          <div className="flex-row justify-between" style={{ marginBottom: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
            <span>Receive (Est.)</span>
          </div>
          <div className="flex-row justify-between">
            <input type="number" placeholder="0.00" readOnly style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '24px', width: '60%', outline: 'none' }} />
            <div className="flex-row gap-2 glass-panel" style={{ padding: '6px 12px', cursor: 'pointer', border: 'none', background: 'rgba(255,255,255,0.08)' }}>
              <span style={{ fontWeight: 600 }}>BTC</span>
              <ChevronDown size={16} />
            </div>
          </div>
        </div>
      </div>

      <button className="btn btn-primary" style={{ width: '100%', padding: '16px', fontSize: '16px', marginTop: '10px' }}>
        {tradeType === 'buy' ? 'Execute Buy Order' : 'Execute Sell Order'}
        <ArrowRight size={18} />
      </button>

      <div style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-secondary)' }}>
        Zero-fee paper trading simulator
      </div>
    </div>
  );
};

export default TradePanel;
