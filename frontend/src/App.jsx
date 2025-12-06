// frontend/src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Inicio from './pages/Inicio';
import Tareas from './pages/Tareas';
import Recordatorios from './pages/Recordatorios';
import Notas from './pages/Notas';
import CalendarioPage from './pages/CalendarioPage';
import './styles/App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/tareas" element={<Tareas />} />
            <Route path="/recordatorios" element={<Recordatorios />} />
            <Route path="/notas" element={<Notas />} />
            <Route path="/calendario" element={<CalendarioPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;