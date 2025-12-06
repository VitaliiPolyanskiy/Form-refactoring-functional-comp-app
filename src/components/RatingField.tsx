import React, { useState, forwardRef, useImperativeHandle } from 'react';

type Props = { value: string };

export interface RatingFieldHandle {
  getValue: () => string;
  getValidity: () => boolean;
}

// Обычный функциональный компонент не может получать ref.
// Чтобы разрешить это — используется forwardRef.
// Это функция-обёртка (Higher-Order Function), с помощью 
// которой React позволяет передавать ref внутрь дочернего компонента.
// forwardRef — это функция, которая принимает компонент и возвращает 
// новый компонент, способный принимать ref от родителя

const RatingField = forwardRef<RatingFieldHandle, Props>(({ value }, ref) => {
  const validate = (v: string) => {
    const n = Number(v);
    return n >= 1 && n <= 12;
  };

  const initialValid = validate(value);
  const [state, setState] = useState({
    value,
    valid: initialValid,
    error: initialValid ? '' : 'Рейтинг должен быть от 1 до 12',
  });

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    const ok = validate(v);
    setState({
      value: v,
      valid: ok,
      error: ok ? '' : 'Рейтинг должен быть от 1 до 12',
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
      <label>Рейтинг</label>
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

export default RatingField;
