import React from 'react';

function Container({ children, maxWidth = '1200px' }) {
  return (
    <div style={{ maxWidth, margin: '0 auto', padding: '0 20px', width: '100%', boxSizing: 'border-box' }}>
      {children}
    </div>
  );
}

export default Container;