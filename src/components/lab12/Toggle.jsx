import React, { createContext, useContext, useState } from 'react';

const ToggleContext = createContext();

export function Toggle({ children }) {
  const [on, setOn] = useState(false);
  const toggle = () => setOn((prev) => !prev);
  return <ToggleContext.Provider value={{ on, toggle }}>{children}</ToggleContext.Provider>;
}

Toggle.Button = function ToggleButton({ children = 'Показать / Скрыть' }) {
  const { on, toggle } = useContext(ToggleContext);
  return (
    <button
      type="button"
      onClick={toggle}
      style={{ padding: '8px 14px', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
    >
      {on ? 'Скрыть детали ▲' : children}
    </button>
  );
};

Toggle.Content = function ToggleContent({ children }) {
  const { on } = useContext(ToggleContext);
  return on ? <div style={{ marginTop: '10px', padding: '10px', background: '#252525', borderRadius: '6px' }}>{children}</div> : null;
};