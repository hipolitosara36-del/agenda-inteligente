import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckSquare, Bell, FileText, Calendar, TrendingUp } from 'lucide-react';
import { obtenerTareas, obtenerRecordatorios, obtenerNotas, obtenerEventos } from '../services/firebase';
import '../styles/Inicio.css';

function Inicio() {
  const navigate = useNavigate();
  const [estadisticas, setEstadisticas] = useState({
    tareasPendientes: 0,
    recordatoriosHoy: 0,
    totalNotas: 0,
    eventosProximos: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarEstadisticas();
  }, []);

  const cargarEstadisticas = async () => {
    try {
      const [tareas, recordatorios, notas, eventos] = await Promise.all([
        obtenerTareas(),
        obtenerRecordatorios(),
        obtenerNotas(),
        obtenerEventos()
      ]);

      const hoy = new Date().toISOString().split('T')[0];
      
      setEstadisticas({
        tareasPendientes: tareas.filter(t => t.estatus === 'pendiente').length,
        recordatoriosHoy: recordatorios.filter(r => r.fechaHora?.startsWith(hoy)).length,
        totalNotas: notas.length,
        eventosProximos: eventos.filter(e => e.fecha >= hoy).length
      });
    } catch (error) {
      console.error('Error al cargar estadísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  const tarjetas = [
    {
      titulo: 'Tareas Pendientes',
      valor: estadisticas.tareasPendientes,
      icono: <CheckSquare size={40} />,
      color: '#667eea',
      ruta: '/tareas'
    },
    {
      titulo: 'Recordatorios Hoy',
      valor: estadisticas.recordatoriosHoy,
      icono: <Bell size={40} />,
      color: '#f093fb',
      ruta: '/recordatorios'
    },
    {
      titulo: 'Notas Guardadas',
      valor: estadisticas.totalNotas,
      icono: <FileText size={40} />,
      color: '#4facfe',
      ruta: '/notas'
    },
    {
      titulo: 'Eventos Próximos',
      valor: estadisticas.eventosProximos,
      icono: <Calendar size={40} />,
      color: '#43e97b',
      ruta: '/calendario'
    }
  ];

  if (loading) {
    return (
      <div className="inicio-container">
        <div className="loading">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="inicio-container">
      <header className="inicio-header">
        <div>
          <h1>¡Bienvenido a tu Agenda Inteligente! 🎓</h1>
          <p className="subtitulo">Organiza tus tareas, recordatorios y notas en un solo lugar</p>
        </div>
        <div className="fecha-actual">
          <Calendar size={24} />
          <span>{new Date().toLocaleDateString('es-MX', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
      </header>

      <section className="estadisticas-grid">
        {tarjetas.map((tarjeta, index) => (
          <div 
            key={index}
            className="stat-card"
            style={{ borderLeft: `4px solid ${tarjeta.color}` }}
            onClick={() => navigate(tarjeta.ruta)}
          >
            <div className="stat-icono" style={{ color: tarjeta.color }}>
              {tarjeta.icono}
            </div>
            <div className="stat-info">
              <h3>{tarjeta.valor}</h3>
              <p>{tarjeta.titulo}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="acciones-rapidas">
        <h2>Acciones Rápidas</h2>
        <div className="acciones-grid">
          <button 
            className="accion-btn"
            onClick={() => navigate('/tareas')}
            style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
          >
            <CheckSquare size={24} />
            <span>Nueva Tarea</span>
          </button>
          
          <button 
            className="accion-btn"
            onClick={() => navigate('/recordatorios')}
            style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}
          >
            <Bell size={24} />
            <span>Nuevo Recordatorio</span>
          </button>
          
          <button 
            className="accion-btn"
            onClick={() => navigate('/notas')}
            style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}
          >
            <FileText size={24} />
            <span>Nueva Nota</span>
          </button>
          
          <button 
            className="accion-btn"
            onClick={() => navigate('/calendario')}
            style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}
          >
            <Calendar size={24} />
            <span>Ver Calendario</span>
          </button>
        </div>
      </section>

      <section className="motivacion">
        <div className="motivacion-card">
          <TrendingUp size={48} color="#667eea" />
          <div>
            <h3>¡Sigue así! 💪</h3>
            <p>La organización es el primer paso hacia el éxito académico</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Inicio;