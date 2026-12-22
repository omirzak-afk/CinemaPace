import React, { createContext, useContext, useState } from 'react';

const AccordionContext = createContext();
const ItemContext = createContext();

export function Accordion({ multiple = false, children }) {
  const [openIndexes, setOpenIndexes] = useState([0]);

  const toggleIndex = (idx) => {
    setOpenIndexes((prev) => {
      const exists = prev.includes(idx);
      if (multiple) {
        return exists ? prev.filter((i) => i !== idx) : [...prev, idx];
      }
      return exists ? [] : [idx];
    });
  };

  const items = React.Children.toArray(children);

  return (
    <AccordionContext.Provider value={{ openIndexes, toggleIndex }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {items.map((child, index) => (
          <ItemContext.Provider key={index} value={index}>
            {child}
          </ItemContext.Provider>
        ))}
      </div>
    </AccordionContext.Provider>
  );
}

Accordion.Item = function AccordionItem({ children }) {
  return <div style={{ border: '1px solid #333', borderRadius: '6px', overflow: 'hidden' }}>{children}</div>;
};

Accordion.Title = function AccordionTitle({ children }) {
  const { openIndexes, toggleIndex } = useContext(AccordionContext);
  const index = useContext(ItemContext);
  const isOpen = openIndexes.includes(index);

  return (
    <button
      type="button"
      onClick={() => toggleIndex(index)}
      style={{
        width: '100%',
        textAlign: 'left',
        padding: '12px 16px',
        background: '#222',
        color: '#fff',
        border: 'none',
        cursor: 'pointer',
        fontWeight: 'bold',
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <span>{children}</span>
      <span>{isOpen ? '−' : '+'}</span>
    </button>
  );
};

Accordion.Content = function AccordionContent({ children }) {
  const { openIndexes } = useContext(AccordionContext);
  const index = useContext(ItemContext);
  if (!openIndexes.includes(index)) return null;

  return <div style={{ padding: '12px 16px', background: '#181818', color: '#ccc' }}>{children}</div>;
};