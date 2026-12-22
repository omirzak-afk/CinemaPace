import React, { createContext, useContext, useState } from 'react';

const TabsContext = createContext();

export function Tabs({ defaultIndex = 0, children }) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  return (
    <TabsContext.Provider value={{ activeIndex, setActiveIndex }}>
      <div>{children}</div>
    </TabsContext.Provider>
  );
}

Tabs.List = function TabsList({ children }) {
  const items = React.Children.toArray(children);
  return (
    <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid #333', paddingBottom: '8px', marginBottom: '12px' }}>
      {items.map((child, index) => React.cloneElement(child, { index }))}
    </div>
  );
};

Tabs.Tab = function TabsTab({ children, index }) {
  const { activeIndex, setActiveIndex } = useContext(TabsContext);
  const isActive = activeIndex === index;
  return (
    <button
      type="button"
      onClick={() => setActiveIndex(index)}
      style={{
        padding: '8px 14px',
        background: isActive ? '#e50914' : '#2a2a2a',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
      }}
    >
      {children}
    </button>
  );
};

Tabs.Panels = function TabsPanels({ children }) {
  const { activeIndex } = useContext(TabsContext);
  const panels = React.Children.toArray(children);
  return <div>{panels[activeIndex] || null}</div>;
};

Tabs.Panel = function TabsPanel({ children }) {
  return <div style={{ padding: '10px 0' }}>{children}</div>;
};