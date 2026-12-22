import React from 'react';

export function withLoading(WrappedComponent) {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) {
      return <p style={{ color: '#e50914', fontWeight: 'bold' }}>Loading...</p>;
    }
    return <WrappedComponent {...props} />;
  };
}