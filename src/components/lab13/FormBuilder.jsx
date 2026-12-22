import React from 'react';
import { useFormBuilder } from './FormProvider';
import FieldEditor from './FieldEditor';

export default function FormBuilder() {
  const { fields, addField, undo, redo, canUndo, canRedo } = useFormBuilder();

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
        <button
          type="button"
          onClick={addField}
          style={{
            padding: '10px 16px',
            background: '#e50914',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          + Добавить поле
        </button>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            type="button"
            disabled={!canUndo}
            onClick={undo}
            style={{
              padding: '8px 14px',
              background: canUndo ? '#333' : '#222',
              color: canUndo ? '#fff' : '#666',
              border: '1px solid #444',
              borderRadius: '6px',
              cursor: canUndo ? 'pointer' : 'not-allowed',
            }}
          >
            ↶ Undo
          </button>
          <button
            type="button"
            disabled={!canRedo}
            onClick={redo}
            style={{
              padding: '8px 14px',
              background: canRedo ? '#333' : '#222',
              color: canRedo ? '#fff' : '#666',
              border: '1px solid #444',
              borderRadius: '6px',
              cursor: canRedo ? 'pointer' : 'not-allowed',
            }}
          >
            ↷ Redo
          </button>
        </div>
      </div>

      {fields.length === 0 ? (
        <p style={{ color: '#888', textAlign: 'center', padding: '16px' }}>Полей нет. Нажмите «+ Добавить поле».</p>
      ) : (
        fields.map((field) => <FieldEditor key={field.id} field={field} />)
      )}
    </div>
  );
}