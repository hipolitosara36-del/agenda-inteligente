import { Link, useLocation } from 'react-router-dom';
import { Home, CheckSquare, Bell, FileText, Calendar } from 'lucide-react';
import '../styles/Navbar.css';

function Navbar() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'nav-link active' : 'nav-link';
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>📚 Agenda Inteligente</h2>
      </div>
      
      <ul className="navbar-menu">
        <li>
          <Link to="/" className={isActive('/')}>
            <Home size={20} />
            <span>Inicio</span>
          </Link>
        </li>
        
        <li>
          <Link to="/tareas" className={isActive('/tareas')}>
            <CheckSquare size={20} />
            <span>Tareas</span>
          </Link>
        </li>
        
        <li>
          <Link to="/recordatorios" className={isActive('/recordatorios')}>
            <Bell size={20} />
            <span>Recordatorios</span>
          </Link>
        </li>
        
        <li>
          <Link to="/notas" className={isActive('/notas')}>
            <FileText size={20} />
            <span>Notas</span>
          </Link>
        </li>
        
        <li>
          <Link to="/calendario" className={isActive('/calendario')}>
            <Calendar size={20} />
            <span>Calendario</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;