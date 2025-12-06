// frontend/src/pages/CalendarioPage.jsx
// Página del calendario con vista mensual

import { useState, useEffect } from 'react';
import { Plus, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { crearEvento, obtenerEventos, eliminarEvento } from '../services/firebase';
import '../styles/Calendario.css';

function CalendarioPage() {
  const [eventos, setEventos] = useState([]);
  const [fechaActual, setFechaActual] = useState(new Date());
  const [mostrarModal, setMostrarModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [nuevoEvento, setNuevoEvento] = useState({
    titulo: '',
    fecha: '',
    horaInicio: '',
    horaFin: '',
    tipo: 'evento',
    descripcion: ''
  });

  const diasSemana = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const meses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  useEffect(() => {
    cargarEventos();
  }, []);

  const cargarEventos = async () => {
    setLoading(true);
    const eventosData = await obtenerEventos();
    setEventos(eventosData);
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await crearEvento(nuevoEvento);
    await cargarEventos();
    cerrarModal();
  };

  const cerrarModal = () => {
    setMostrarModal(false);
    setNuevoEvento({
      titulo: '',
      fecha: '',
      horaInicio: '',
      horaFin: '',
      tipo: 'evento',
      descripcion: ''
    });
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Eliminar este evento?')) {
      await eliminarEvento(id);
      await cargarEventos();
    }
  };

  const mesAnterior = () => {
    setFechaActual(new Date(fechaActual.getFullYear(), fechaActual.getMonth() - 1));
  };

  const mesSiguiente = () => {
    setFechaActual(new Date(fechaActual.getFullYear(), fechaActual.getMonth() + 1));
  };

  const obtenerDiasDelMes = () => {
    const año = fechaActual.getFullYear();
    const mes = fechaActual.getMonth();
    const primerDia = new Date(año, mes, 1).getDay();
    const ultimoDia = new Date(año, mes + 1, 0).getDate();
    
    const dias = [];
    
    // Días vacíos al inicio
    for (let i = 0; i < primerDia; i++) {
      dias.push(null);
    }
    
    // Días del mes
    for (let dia = 1; dia <= ultimoDia; dia++) {
      dias.push(dia);
    }
    
    return dias;
  };

  const obtenerEventosDelDia = (dia) => {
    if (!dia) return [];
    
    const fechaBuscada = `${fechaActual.getFullYear()}-${String(fechaActual.getMonth() + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
    
    return eventos.filter(evento => evento.fecha === fechaBuscada);
  };

  const esHoy = (dia) => {
    const hoy = new Date();
    return dia === hoy.getDate() && 
           fechaActual.getMonth() === hoy.getMonth() && 
           fechaActual.getFullYear() === hoy.getFullYear();
  };

  const getTipoColor = (tipo) => {
    const colores = {
      clase: '#3b82f6',
      examen: '#ef4444',
      entrega: '#f59e0b',
      evento: '#8b5cf6'
    };
    return colores[tipo] || colores.evento;
  };

  const dias = obtenerDiasDelMes();

  if (loading) {
    return <div className="loading-container">Cargando calendario...</div>;
  }

  return (
    <div className="calendario-container">
      <header className="calendario-header">
        <div>
          <h1>📅 Calendario</h1>
          <p>Visualiza y organiza tus eventos</p>
        </div>
        <button className="btn-agregar" onClick={() => setMostrarModal(true)}>
          <Plus size={20} />
          Nuevo Evento
        </button>
      </header>

      <div className="calendario-controles">
        <button className="btn-nav" onClick={mesAnterior}>
          <ChevronLeft size={24} />
        </button>
        
        <h2 className="mes-actual">
          {meses[fechaActual.getMonth()]} {fechaActual.getFullYear()}
        </h2>
        
        <button className="btn-nav" onClick={mesSiguiente}>
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="calendario-grid">
        {/* Encabezados de días */}
        {diasSemana.map((dia, index) => (
          <div key={index} className="dia-semana-header">
            {dia}
          </div>
        ))}
        
        {/* Días del mes */}
        {dias.map((dia, index) => (
          <div 
            key={index} 
            className={`dia-celda ${!dia ? 'vacio' : ''} ${esHoy(dia) ? 'hoy' : ''}`}
          >
            {dia && (
              <>
                <span className="numero-dia">{dia}</span>
                <div className="eventos-dia">
                  {obtenerEventosDelDia(dia).map((evento) => (
                    <div 
                      key={evento.id}
                      className="evento-mini"
                      style={{ backgroundColor: getTipoColor(evento.tipo) }}
                      title={`${evento.titulo} - ${evento.horaInicio}`}
                    >
                      {evento.titulo}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="eventos-lista">
        <h3>Próximos Eventos</h3>
        {eventos.length === 0 ? (
          <p className="sin-eventos">No hay eventos programados</p>
        ) : (
          <div className="eventos-cards">
            {eventos.slice(0, 5).map(evento => (
              <div 
                key={evento.id} 
                className="evento-card"
                style={{ borderLeft: `4px solid ${getTipoColor(evento.tipo)}` }}
              >
                <div className="evento-info">
                  <h4>{evento.titulo}</h4>
                  <p className="evento-fecha">
                    📅 {evento.fecha} | ⏰ {evento.horaInicio} - {evento.horaFin}
                  </p>
                  {evento.descripcion && (
                    <p className="evento-descripcion">{evento.descripcion}</p>
                  )}
                </div>
                <button 
                  className="btn-eliminar-evento"
                  onClick={() => handleEliminar(evento.id)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {mostrarModal && (
        <div className="modal-overlay" onClick={cerrarModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Nuevo Evento</h2>
              <button className="btn-cerrar" onClick={cerrarModal}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Título *</label>
                <input
                  type="text"
                  value={nuevoEvento.titulo}
                  onChange={(e) => setNuevoEvento({...nuevoEvento, titulo: e.target.value})}
                  required
                  placeholder="Ej: Clase de Matemáticas"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Fecha *</label>
                  <input
                    type="date"
                    value={nuevoEvento.fecha}
                    onChange={(e) => setNuevoEvento({...nuevoEvento, fecha: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Tipo</label>
                  <select
                    value={nuevoEvento.tipo}
                    onChange={(e) => setNuevoEvento({...nuevoEvento, tipo: e.target.value})}
                  >
                    <option value="evento">Evento</option>
                    <option value="clase">Clase</option>
                    <option value="examen">Examen</option>
                    <option value="entrega">Entrega</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Hora Inicio *</label>
                  <input
                    type="time"
                    value={nuevoEvento.horaInicio}
                    onChange={(e) => setNuevoEvento({...nuevoEvento, horaInicio: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Hora Fin</label>
                  <input
                    type="time"
                    value={nuevoEvento.horaFin}
                    onChange={(e) => setNuevoEvento({...nuevoEvento, horaFin: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Descripción</label>
                <textarea
                  value={nuevoEvento.descripcion}
                  onChange={(e) => setNuevoEvento({...nuevoEvento, descripcion: e.target.value})}
                  placeholder="Detalles del evento..."
                  rows="3"
                />
              </div>

              <div className="modal-botones">
                <button type="button" className="btn-cancelar" onClick={cerrarModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn-guardar">
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CalendarioPage;