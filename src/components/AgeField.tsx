import React, { useState, forwardRef, useImperativeHandle } from 'react';

type Props = { value: string };

export interface AgeFieldHandle {
  getValue: () => string;
  getValidity: () => boolean;
}

// Звичайний функціональний компонент не може отримувати ref.
// Щоб дозволити це — використовується forwardRef.
// Це функція-обгортка (Higher-Order Function), за допомогою 
// якої React дозволяє передавати ref всередину дочірнього компонента.
// forwardRef — це функція, яка приймає компонент і повертає 
// новий компонент, здатний приймати ref від батьківського компонента

const AgeField = forwardRef<AgeFieldHandle, Props>(({ value }, ref) => {
  const validate = (v: string) => Number(v) > 0;

  const initialValid = validate(value);
  const [state, setState] = useState({
    value,
    valid: initialValid,
    error: initialValid ? '' : 'Вік має бути більшим за 0',
  });

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    const ok = validate(v);
    setState({
      value: v,
      valid: ok,
      error: ok ? '' : 'Вік має бути більшим за 0',
    });
  };

  // Цей хук дозволяє явно вказати, які методи або властивості 
  // будуть доступні батьківському компоненту через ref.
  // Він перетворює компонент на об'єкт з методами, як у класового.
  // Працює тільки разом з forwardRef

  useImperativeHandle(ref, () => ({
    getValue: () => state.value,
    getValidity: () => state.valid,
  }));

  return (
    <div className="field">
      <label>Вік</label>
      <input
        type="number"
        value={state.value}
        onChange={onChange}
        className={state.valid ? 'valid' : 'invalid'}
      />
      {!state.valid && <div className="error">{state.error}</div>}
    </div>
  );
});

export default AgeField;