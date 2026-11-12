import React, { useRef } from 'react';
import Swal from 'sweetalert2';
import NameField from './NameField';
import SurnameField from './SurnameField';
import AgeField from './AgeField';
import RatingField from './RatingField';

export default function StudentForm() {

  // useRef - це хук, який створює об'єкт-посилання (ref)
  // ref - це постійний об'єкт, який не змінюється між рендерами
  // Якщо ref передати в JSX — React заповнить current DOM-елементом
  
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
        title: 'Помилка',
        text: 'Будь ласка, виправте помилки у формі',
      });
      return;
    }

    Swal.fire({
      title: 'Дані студента',
      html: `
        <div style="text-align: left; font-size: 16px;">
          <b>Ім'я:</b> ${name}<br/>
          <b>Прізвище:</b> ${surname}<br/>
          <b>Вік:</b> ${age}<br/>
          <b>Рейтинг:</b> ${rating}
        </div>
      `,
      icon: 'info',
      confirmButtonColor: '#4b9ce2'
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <NameField ref={nameRef} value="" />
      <SurnameField ref={surnameRef} value="" />
      <AgeField ref={ageRef} value="0" />
      <RatingField ref={ratingRef} value="0" />

      <div style={{ marginTop: 16 }}>
        <button type="submit">Надіслати</button>
      </div>
    </form>
  );
}