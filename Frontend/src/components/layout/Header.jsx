import React from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Bell, Settings, Command } from 'lucide-react';

export default function Header() {
  const location = useLocation();
  const pathParts = location.pathname.split('/').filter(Boolean);
  const currentPath = pathParts.length > 0 ? pathParts[0] : 'onboarding';

  return (
    <header style={{
      height: '72px',
      background: 'rgba(255, 255, 255, 0.8)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--outline-variant)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px',
      position: 'sticky',
      top: 0,
      zIndex: 10,
    }}>
      
      {/* Breadcrumbs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--on-surface-variant)' }}>
        <span style={{ fontWeight: 500 }}>Workspace</span>
        <span>/</span>
        <span style={{ color: 'var(--primary)', fontWeight: 600, textTransform: 'capitalize' }}>{currentPath}</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        {/* Global Search */}
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--on-surface-variant)' }}>
            <Search size={16} />
          </div>
          <input 
            type="text" 
            placeholder="Search roles or companies..."
            style={{
              width: '280px',
              padding: '10px 12px 10px 36px',
              background: 'var(--surface-container)',
              border: '1px solid transparent',
              borderRadius: '8px',
              fontSize: '13px',
              fontFamily: 'Inter',
              color: 'var(--on-surface)',
              outline: 'none',
              transition: 'all 0.2s'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'var(--outline-variant)';
              e.target.style.background = 'var(--surface)';
              e.target.style.boxShadow = '0 0 0 3px rgba(196, 139, 87, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'transparent';
              e.target.style.background = 'var(--surface-container)';
              e.target.style.boxShadow = 'none';
            }}
          />
          <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--on-surface-variant)', fontSize: '11px', display: 'flex', gap: '4px', alignItems: 'center', background: 'var(--surface-container-high)', padding: '2px 6px', borderRadius: '4px', fontFamily: 'JetBrains Mono' }}>
             <Command size={10} /> K
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: 'var(--on-surface-variant)' }}>
          <Bell size={18} style={{ cursor: 'pointer' }} />
          <Settings size={18} style={{ cursor: 'pointer' }} />
          <div style={{ width: '1px', height: '24px', background: 'var(--outline-variant)' }} />
          <div style={{
            width: '32px', height: '32px', borderRadius: '8px',
            background: 'var(--primary-container)',
            border: '1px solid var(--outline-variant)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
          }}>
            <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '13px' }}>RJ</span>
          </div>
        </div>
      </div>

    </header>
  );
}
