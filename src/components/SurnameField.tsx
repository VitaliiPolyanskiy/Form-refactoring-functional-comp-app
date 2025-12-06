import React, { useState, forwardRef, useImperativeHandle } from 'react';

type Props = { value: string };

export interface SurnameFieldHandle {
  getValue: () => string;
  getValidity: () => boolean;
}

// Обычный функциональный компонент не может получать ref.
// Чтобы разрешить это — используется forwardRef.
// Это функция-обёртка (Higher-Order Function), с помощью 
// которой React позволяет передавать ref внутрь дочернего компонента.
// forwardRef — это функция, которая принимает компонент и возвращает 
// новый компонент, способный принимать ref от родителя

const SurnameField = forwardRef<SurnameFieldHandle, Props>(({ value }, ref) => {
  const validate = (v: string) => v.trim().length >= 3;

  const initialValid = validate(value);
  const [state, setState] = useState({
    value,
    valid: initialValid,
    error: initialValid ? '' : 'Фамилия должна содержать минимум 3 символа',
  });

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    const ok = validate(v);
    setState({
      value: v,
      valid: ok,
      error: ok ? '' : 'Фамилия должна содержать минимум 3 символа',
    });
  };

  // Этот хук позволяет явно указать, какие методы или свойства 
  // будут доступны родительскому компоненту через ref.
  // Он превращает компонент в объект с методами, как у классового.
  // Работает только с forwardRef

  useImperativeHandle(ref, () => ({
    getValue: () => state.value,
    getValidity: () => state.valid,
  }));

  return (
    <div className="field">
      <label>Фамилия</label>
      <input
        type="text"
        value={state.value}
        onChange={onChange}
        className={state.valid ? 'valid' : 'invalid'}
      />
      {!state.valid && <div className="error">{state.error}</div>}
    </div>
  );
});

export default SurnameField;
