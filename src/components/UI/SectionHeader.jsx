import React from 'react';

function SectionHeader({ title, subtitle, align = 'left' }) {
  return (
    <div style={{ textAlign: align, marginBottom: '24px' }}>
      <h2 style={{ fontSize: '32px', color: '#043873' }}>{title}</h2>
      {subtitle && <p style={{ color: '#666', marginTop: '8px' }}>{subtitle}</p>}
    </div>
  );
}

export default SectionHeader;