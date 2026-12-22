import React from 'react';
import { useFormBuilder } from './FormProvider';

export default function FieldEditor({ field }) {
  const { updateField, removeField } = useFormBuilder();

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1.2fr auto auto',
        gap: '10px',
        alignItems: 'center',
        padding: '12px',
        background: '#1a1a1a',
        border: '1px solid #333',
        borderRadius: '8px',
        marginBottom: '10px',
      }}
    >
      <div>
        <input
          type="text"
          value={field.label}
          onChange={(e) => updateField(field.id, { label: e.target.value })}
          placeholder="Название поля"
          style={{
            padding: '8px',
            borderRadius: '4px',
            border: '1px solid #444',
            background: '#252525',
            color: '#fff',
            width: '100%',
            boxSizing: 'border-box',
          }}
        />
        {field.type === 'select' && (
          <input
            type="text"
            value={field.options || ''}
            onChange={(e) => updateField(field.id, { options: e.target.value })}
            placeholder="Варианты через запятую (IMAX, VIP, Standard)"
            style={{
              marginTop: '6px',
              padding: '6px 8px',
              borderRadius: '4px',
              border: '1px solid #444',
              background: '#252525',
              color: '#ccc',
              fontSize: '0.85rem',
              width: '100%',
              boxSizing: 'border-box',
            }}
          />
        )}
      </div>

      <select
        value={field.type}
        onChange={(e) => updateField(field.id, { type: e.target.value })}
        style={{
          padding: '8px',
          borderRadius: '4px',
          border: '1px solid #444',
          background: '#252525',
          color: '#fff',
        }}
      >
        <option value="text">text</option>
        <option value="email">email</option>
        <option value="number">number</option>
        <option value="select">select</option>
      </select>

      <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '0.9rem' }}>
        <input
          type="checkbox"
          checked={field.required}
          onChange={(e) => updateField(field.id, { required: e.target.checked })}
        />
        Обяз.
      </label>

      <button
        type="button"
        onClick={() => removeField(field.id)}
        style={{
          padding: '6px 12px',
          background: '#7f1d1d',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Удалить
      </button>
    </div>
  );
}