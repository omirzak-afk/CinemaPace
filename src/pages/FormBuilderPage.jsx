import React, { useRef, useState } from 'react';
import Input from '../components/lab13/Input';
import SearchInput from '../components/lab13/SearchInput';
import CustomInput from '../components/lab13/CustomInput';
import { FormProvider, defaultFormReducer } from '../components/lab13/FormProvider';
import FormBuilder from '../components/lab13/FormBuilder';
import FormPreview from '../components/lab13/FormPreview';

// Пример внешнего кастомного reducer (State Reducer Pattern)
function maxFiveFieldsReducer(state, action) {
  if (action.type === 'ADD_FIELD' && state.fields.length >= 5) {
    alert('Custom Reducer: нельзя добавить больше 5 полей!');
    return state;
  }
  return defaultFormReducer(state, action);
}

export default function FormBuilderPage() {
  // 1. Controlled vs Uncontrolled
  const [controlledName, setControlledName] = useState('Өмірзақ');

  // 2. forwardRef
  const searchRef = useRef(null);

  // 3. useImperativeHandle
  const customInputRef = useRef(null);
  const [imperativeValue, setImperativeValue] = useState('');

  // 4. Edit / Preview mode & Custom Reducer toggle
  const [mode, setMode] = useState('edit'); // 'edit' | 'preview'
  const [useCustomReducer, setUseCustomReducer] = useState(false);

  return (
    <div className="container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px', color: '#fff', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <h1>Advanced Form Builder & Patterns II (Lab 13)</h1>

      {/* Блок 1: Controlled и Uncontrolled Input */}
      <section style={{ background: '#1e1e1e', border: '1px solid #333', borderRadius: '10px', padding: '20px' }}>
        <h3 style={{ marginTop: 0, color: '#e50914' }}>1. Controlled vs Uncontrolled Input</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '6px' }}>
              Controlled Input (value + onChange):
            </label>
            <Input value={controlledName} onChange={setControlledName} />
            <p style={{ fontSize: '0.85rem', color: '#aaa', marginTop: '6px' }}>
              Состояние в React: <strong>{controlledName}</strong>
            </p>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '6px' }}>
              Uncontrolled Input (defaultValue):
            </label>
            <Input defaultValue="John" />
            <p style={{ fontSize: '0.85rem', color: '#aaa', marginTop: '6px' }}>
              Хранит значение внутри DOM / внутреннего state без пропса value
            </p>
          </div>
        </div>
      </section>

      {/* Блок 2: forwardRef */}
      <section style={{ background: '#1e1e1e', border: '1px solid #333', borderRadius: '10px', padding: '20px' }}>
        <h3 style={{ marginTop: 0, color: '#e50914' }}>2. forwardRef (SearchInput)</h3>
        <div style={{ display: 'flex', gap: '10px' }}>
          <SearchInput ref={searchRef} />
          <button
            type="button"
            onClick={() => searchRef.current?.focus()}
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
            Focus search
          </button>
        </div>
      </section>

      {/* Блок 3: useImperativeHandle */}
      <section style={{ background: '#1e1e1e', border: '1px solid #333', borderRadius: '10px', padding: '20px' }}>
        <h3 style={{ marginTop: 0, color: '#e50914' }}>3. useImperativeHandle (CustomInput API)</h3>
        <CustomInput ref={customInputRef} />
        <div style={{ display: 'flex', gap: '10px', marginTop: '12px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => customInputRef.current?.focus()}
            style={{ padding: '8px 14px', background: '#333', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
          >
            Focus
          </button>
          <button
            type="button"
            onClick={() => {
              customInputRef.current?.clear();
              setImperativeValue('');
            }}
            style={{ padding: '8px 14px', background: '#333', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
          >
            Clear
          </button>
          <button
            type="button"
            onClick={() => setImperativeValue(customInputRef.current?.getValue() ?? '')}
            style={{ padding: '8px 14px', background: '#e50914', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
          >
            Get value
          </button>
        </div>
        {imperativeValue !== '' && (
          <p style={{ marginTop: '10px', color: '#66bb6a' }}>
            Полученное значение через ref.getValue(): <strong>{imperativeValue}</strong>
          </p>
        )}
      </section>

      {/* Блок 4: Advanced Form Builder (Provider + State Reducer + Undo/Redo + Edit/Preview) */}
      <FormProvider reducer={useCustomReducer ? maxFiveFieldsReducer : undefined}>
        <section style={{ background: '#1e1e1e', border: '1px solid #333', borderRadius: '10px', padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
            <h3 style={{ margin: 0, color: '#e50914' }}>4. Advanced Form Builder (Provider + State Reducer + Undo/Redo)</h3>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
              <label style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', marginRight: '10px' }}>
                <input
                  type="checkbox"
                  checked={useCustomReducer}
                  onChange={(e) => setUseCustomReducer(e.target.checked)}
                />
                Custom Reducer (лимит 5 полей)
              </label>

              <button
                type="button"
                onClick={() => setMode('edit')}
                style={{
                  padding: '8px 14px',
                  background: mode === 'edit' ? '#e50914' : '#333',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                }}
              >
                Edit Mode
              </button>
              <button
                type="button"
                onClick={() => setMode('preview')}
                style={{
                  padding: '8px 14px',
                  background: mode === 'preview' ? '#e50914' : '#333',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                }}
              >
                Preview Mode
              </button>
            </div>
          </div>

          {mode === 'edit' ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '20px' }}>
              <div>
                <h4 style={{ marginTop: 0, color: '#ccc' }}>Редактор структуры (FormBuilder)</h4>
                <FormBuilder />
              </div>
              <div style={{ background: '#161616', padding: '16px', borderRadius: '8px', border: '1px solid #2c2c2c' }}>
                <h4 style={{ marginTop: 0, color: '#ccc' }}>Live-предпросмотр (FormPreview)</h4>
                <FormPreview />
              </div>
            </div>
          ) : (
            <div style={{ maxWidth: '550px', margin: '0 auto', background: '#161616', padding: '20px', borderRadius: '8px', border: '1px solid #2c2c2c' }}>
              <h4 style={{ marginTop: 0, color: '#ccc' }}>Режим пользователя (Preview Mode)</h4>
              <FormPreview />
            </div>
          )}
        </section>
      </FormProvider>
    </div>
  );
}