import React from 'react';

function Logo({ src, altText = 'Logo', width = 120, height = 40 }) {
  return <img src={src} alt={altText} style={{ width: `${width}px`, height: `${height}px`, objectFit: 'contain' }} />;
}

export default Logo;