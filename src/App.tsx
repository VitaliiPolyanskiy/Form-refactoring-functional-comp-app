import StudentForm from './components/StudentForm'
import Header from './components/Header'

export default function App(){
  return (
    <div className="container">
      <div className="card">
        <Header title="Форма — функциональные компоненты" subtitle="React + TypeScript + Vite" />
        <div className="separator" />
        <StudentForm />
      </div>
    </div>
  )
}
