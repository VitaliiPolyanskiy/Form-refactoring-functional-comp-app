import React, { useRef } from 'react';
import Swal from 'sweetalert2';
import NameField from './NameField';
import SurnameField from './SurnameField';
import AgeField from './AgeField';
import RatingField from './RatingField';

export default function StudentForm() {

  // useRef - это хук, который создаёт объект-ссылку (ref)
  // ref - это постоянный объект, который не меняется между рендерами
  // Если ref передать в JSX — React заполнит current DOM-элементом
  
  const nameRef = useRef<any>(null);
  const surnameRef = useRef<any>(null);
  const ageRef = useRef<any>(null);
  const ratingRef = useRef<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const name = nameRef.current?.getValue();
    const surname = surnameRef.current?.getValue();
    const age = ageRef.current?.getValue();
    const rating = ratingRef.current?.getValue();

    const valid =
      nameRef.current?.getValidity() &&
      surnameRef.current?.getValidity() &&
      ageRef.current?.getValidity() &&
      ratingRef.current?.getValidity();

    if (!valid) {
      Swal.fire({
        icon: 'error',
        title: 'Ошибка',
        text: 'Пожалуйста исправьте ошибки в форме',
      });
      return;
    }

    Swal.fire({
      title: 'Данные студента',
      html: `<b>Имя:</b> ${name}<br/><b>Фамилия:</b> ${surname}<br/><b>Возраст:</b> ${age}<br/><b>Рейтинг:</b> ${rating}`,
      icon: 'info',
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <NameField ref={nameRef} value="" />
      <SurnameField ref={surnameRef} value="" />
      <AgeField ref={ageRef} value="0" />
      <RatingField ref={ratingRef} value="0" />

      <div style={{ marginTop: 12 }}>
        <button type="submit">Отправить</button>
      </div>
    </form>
  );
}
