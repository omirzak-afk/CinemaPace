import React from 'react';

export default function Layout({ header, sidebar, footer, children }) {
  return (
    <div style={{ border: '1px solid #333', borderRadius: '10px', overflow: 'hidden', background: '#141414' }}>
      {header && <div style={{ padding: '12px 16px', background: '#222', borderBottom: '1px solid #333' }}>{header}</div>}
      <div style={{ display: 'flex', minHeight: '160px' }}>
        {sidebar && (
          <aside style={{ width: '200px', padding: '16px', background: '#1a1a1a', borderRight: '1px solid #333' }}>
            {sidebar}
          </aside>
        )}
        <main style={{ flex: 1, padding: '16px' }}>{children}</main>
      </div>
      {footer && <div style={{ padding: '10px 16px', background: '#222', borderTop: '1px solid #333', fontSize: '0.85rem', color: '#aaa' }}>{footer}</div>}
    </div>
  );
}