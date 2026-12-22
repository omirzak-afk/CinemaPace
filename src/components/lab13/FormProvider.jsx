import React, { createContext, useContext, useReducer } from 'react';

const FormContext = createContext(null);

const initialPresent = {
  fields: [
    { id: 1, label: 'Имя зрителя', type: 'text', required: true, options: '' },
    { id: 2, label: 'Email для билета', type: 'email', required: true, options: '' },
    { id: 3, label: 'Количество билетов', type: 'number', required: false, options: '' },
  ],
  values: {},
  errors: {},
};

const initialState = {
  past: [],
  present: initialPresent,
  future: [],
};

export function defaultFormReducer(presentState, action) {
  switch (action.type) {
    case 'ADD_FIELD': {
      const newField = {
        id: Date.now() + Math.random(),
        label: `Новое поле #${presentState.fields.length + 1}`,
        type: 'text',
        required: false,
        options: 'Вариант 1, Вариант 2, Вариант 3',
      };
      return {
        ...presentState,
        fields: [...presentState.fields, newField],
      };
    }

    case 'REMOVE_FIELD': {
      const updatedFields = presentState.fields.filter((f) => f.id !== action.payload);
      const updatedValues = { ...presentState.values };
      const updatedErrors = { ...presentState.errors };
      delete updatedValues[action.payload];
      delete updatedErrors[action.payload];
      return {
        ...presentState,
        fields: updatedFields,
        values: updatedValues,
        errors: updatedErrors,
      };
    }

    case 'UPDATE_FIELD': {
      const { id, updates } = action.payload;
      return {
        ...presentState,
        fields: presentState.fields.map((f) => (f.id === id ? { ...f, ...updates } : f)),
      };
    }

    case 'UPDATE_VALUE': {
      const { id, value } = action.payload;
      const nextErrors = { ...presentState.errors };
      delete nextErrors[id];
      return {
        ...presentState,
        values: { ...presentState.values, [id]: value },
        errors: nextErrors,
      };
    }

    case 'SET_ERRORS':
      return {
        ...presentState,
        errors: action.payload,
      };

    case 'RESET_FORM':
      return {
        ...presentState,
        values: {},
        errors: {},
      };

    default:
      return presentState;
  }
}

export function FormProvider({ children, reducer: externalReducer }) {
  const activeReducer = externalReducer || defaultFormReducer;

  const historyReducer = (state, action) => {
    if (action.type === 'UNDO') {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      const newPast = state.past.slice(0, state.past.length - 1);
      return {
        past: newPast,
        present: previous,
        future: [state.present, ...state.future],
      };
    }

    if (action.type === 'REDO') {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      const newFuture = state.future.slice(1);
      return {
        past: [...state.past, state.present],
        present: next,
        future: newFuture,
      };
    }

    const nextPresent = activeReducer(state.present, action);
    if (nextPresent === state.present) return state;

    // В историю Undo/Redo записываем структурные изменения конструктора полей
    const isStructuralAction = ['ADD_FIELD', 'REMOVE_FIELD', 'UPDATE_FIELD'].includes(action.type);
    if (isStructuralAction) {
      return {
        past: [...state.past, state.present],
        present: nextPresent,
        future: [],
      };
    }

    return {
      ...state,
      present: nextPresent,
    };
  };

  const [history, dispatch] = useReducer(historyReducer, initialState);
  const { present, past, future } = history;

  const addField = () => dispatch({ type: 'ADD_FIELD' });
  const removeField = (id) => dispatch({ type: 'REMOVE_FIELD', payload: id });
  const updateField = (id, updates) => dispatch({ type: 'UPDATE_FIELD', payload: { id, updates } });
  const updateValue = (id, value) => dispatch({ type: 'UPDATE_VALUE', payload: { id, value } });
  const setErrors = (errors) => dispatch({ type: 'SET_ERRORS', payload: errors });
  const resetForm = () => dispatch({ type: 'RESET_FORM' });
  const undo = () => dispatch({ type: 'UNDO' });
  const redo = () => dispatch({ type: 'REDO' });

  return (
    <FormContext.Provider
      value={{
        fields: present.fields,
        values: present.values,
        errors: present.errors,
        addField,
        removeField,
        updateField,
        updateValue,
        setErrors,
        resetForm,
        undo,
        redo,
        canUndo: past.length > 0,
        canRedo: future.length > 0,
      }}
    >
      {children}
    </FormContext.Provider>
  );
}

export function useFormBuilder() {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error('useFormBuilder должен использоваться внутри FormProvider');
  return ctx;
}