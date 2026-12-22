import React, { useState } from 'react';
import { useFormBuilder } from './FormProvider';
import DynamicField from './DynamicField';

export default function FormPreview() {
  const { fields, values, setErrors, resetForm } = useFormBuilder();
  const [submittedData, setSubmittedData] = useState(null);

  const validate = () => {
    const nextErrors = {};
    fields.forEach((field) => {
      const rawVal = (values[field.id] ?? '').toString().trim();

      if (field.required && !rawVal) {
        nextErrors[field.id] = `Поле «${field.label}» обязательно для заполнения`;
        return;
      }

      if (rawVal && field.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(rawVal)) {
          nextErrors[field.id] = 'Введите корректный email (например, user@mail.kz)';
        }
      }

      if (rawVal && field.type === 'number') {
        if (Number.isNaN(Number(rawVal))) {
          nextErrors[field.id] = 'Значение должно быть числом';
        }
      }
    });

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      setSubmittedData(null);
      return;
    }

    const formattedResult = {};
    fields.forEach((field) => {
      formattedResult[field.label] = values[field.id] ?? '';
    });
    setSubmittedData(formattedResult);
  };

  const handleFullReset = () => {
    resetForm();
    setSubmittedData(null);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        {fields.map((field) => (
          <DynamicField key={field.id} field={field} />
        ))}

        <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
          <button
            type="submit"
            style={{
              padding: '10px 20px',
              background: '#e50914',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            Submit
          </button>
          <button
            type="button"
            onClick={handleFullReset}
            style={{
              padding: '10px 16px',
              background: '#333',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            Сбросить значения
          </button>
        </div>
      </form>

      {submittedData && (
        <div
          style={{
            marginTop: '20px',
            padding: '14px',
            background: '#16281b',
            border: '1px solid #2e7d32',
            borderRadius: '8px',
          }}
        >
          <strong style={{ color: '#66bb6a' }}>Форма успешно отправлена! Результат:</strong>
          <pre style={{ marginTop: '8px', color: '#e0e0e0', overflowX: 'auto' }}>
            {JSON.stringify(submittedData, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}