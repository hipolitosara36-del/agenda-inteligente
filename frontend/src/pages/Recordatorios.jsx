// frontend/src/pages/Recordatorios.jsx
// Página para gestionar recordatorios

import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit, X, Bell, Clock } from 'lucide-react';
import { crearRecordatorio, obtenerRecordatorios, actualizarRecordatorio, eliminarRecordatorio } from '../services/firebase';
import '../styles/Recordatorios.css';

function Recordatorios() {
  const [recordatorios, setRecordatorios] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [recordatorioEditando, setRecordatorioEditando] = useState(null);
  const [loading, setLoading] = useState(true);
  const [nuevoRecordatorio, setNuevoRecordatorio] = useState({
    titulo: '',
    descripcion: '',
    fechaHora: '',
    tipo: 'general'
  });

  useEffect(() => {
    cargarRecordatorios();
  }, []);

  const cargarRecordatorios = async () => {
    setLoading(true);
    const recordatoriosData = await obtenerRecordatorios();
    setRecordatorios(recordatoriosData);
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (recordatorioEditando) {
      await actualizarRecordatorio(recordatorioEditando.id, nuevoRecordatorio);
    } else {
      await crearRecordatorio(nuevoRecordatorio);
    }
    
    await cargarRecordatorios();
    cerrarModal();
  };

  const cerrarModal = () => {
    setMostrarModal(false);
    setRecordatorioEditando(null);
    setNuevoRecordatorio({
      titulo: '',
      descripcion: '',
      fechaHora: '',
      tipo: 'general'
    });
  };

  const abrirEditar = (recordatorio) => {
    setRecordatorioEditando(recordatorio);
    setNuevoRecordatorio({
      titulo: recordatorio.titulo,
      descripcion: recordatorio.descripcion,
      fechaHora: recordatorio.fechaHora,
      tipo: recordatorio.tipo
    });
    setMostrarModal(true);
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Eliminar este recordatorio?')) {
      await eliminarRecordatorio(id);
      await cargarRecordatorios();
    }
  };

  const getTipoIcono = (tipo) => {
    const iconos = {
      clase: '📖',
      examen: '📝',
      entrega: '📤',
      evento: '🎯',
      general: '🔔'
    };
    return iconos[tipo] || iconos.general;
  };

  const getTipoColor = (tipo) => {
    const colores = {
      clase: '#3b82f6',
      examen: '#ef4444',
      entrega: '#f59e0b',
      evento: '#8b5cf6',
      general: '#10b981'
    };
    return colores[tipo] || colores.general;
  };

  const esProximo = (fechaHora) => {
    const ahora = new Date();
    const fecha = new Date(fechaHora);
    const diferencia = fecha - ahora;
    return diferencia > 0 && diferencia < 24 * 60 * 60 * 1000; // Próximas 24 horas
  };

  const formatearFecha = (fechaHora) => {
    const fecha = new Date(fechaHora);
    return fecha.toLocaleDateString('es-MX', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="loading-container">Cargando recordatorios...</div>;
  }

  return (
    <div className="recordatorios-container">
      <header className="recordatorios-header">
        <div>
          <h1>🔔 Recordatorios</h1>
          <p>Mantente al día con tus actividades importantes</p>
        </div>
        <button className="btn-agregar" onClick={() => setMostrarModal(true)}>
          <Plus size={20} />
          Nuevo Recordatorio
        </button>
      </header>

      <div className="recordatorios-stats">
        <div className="stat-item">
          <Bell size={24} />
          <div>
            <span className="stat-numero">{recordatorios.length}</span>
            <span className="stat-texto">Total</span>
          </div>
        </div>
        <div className="stat-item">
          <Clock size={24} />
          <div>
            <span className="stat-numero">
              {recordatorios.filter(r => esProximo(r.fechaHora)).length}
            </span>
            <span className="stat-texto">Próximos</span>
          </div>
        </div>
      </div>

      <div className="recordatorios-lista">
        {recordatorios.length === 0 ? (
          <div className="sin-recordatorios">
            <Bell size={64} color="#ccc" />
            <p>No hay recordatorios</p>
            <button className="btn-crear-primera" onClick={() => setMostrarModal(true)}>
              Crear primer recordatorio
            </button>
          </div>
        ) : (
          recordatorios.map(recordatorio => (
            <div 
              key={recordatorio.id} 
              className={`recordatorio-card ${esProximo(recordatorio.fechaHora) ? 'proximo' : ''}`}
              style={{ borderLeft: `4px solid ${getTipoColor(recordatorio.tipo)}` }}
            >
              <div className="recordatorio-icono">
                <span style={{ fontSize: '2rem' }}>
                  {getTipoIcono(recordatorio.tipo)}
                </span>
              </div>
              
              <div className="recordatorio-contenido">
                <div className="recordatorio-header">
                  <h3>{recordatorio.titulo}</h3>
                  <span 
                    className="tipo-badge"
                    style={{ backgroundColor: getTipoColor(recordatorio.tipo) }}
                  >
                    {recordatorio.tipo}
                  </span>
                </div>
                
                {recordatorio.descripcion && (
                  <p className="recordatorio-descripcion">{recordatorio.descripcion}</p>
                )}
                
                <div className="recordatorio-fecha">
                  <Clock size={16} />
                  <span>{formatearFecha(recordatorio.fechaHora)}</span>
                </div>
              </div>
              
              <div className="recordatorio-acciones">
                <button 
                  className="btn-icono btn-editar"
                  onClick={() => abrirEditar(recordatorio)}
                >
                  <Edit size={18} />
                </button>
                <button 
                  className="btn-icono btn-eliminar"
                  onClick={() => handleEliminar(recordatorio.id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {mostrarModal && (
        <div className="modal-overlay" onClick={cerrarModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{recordatorioEditando ? 'Editar Recordatorio' : 'Nuevo Recordatorio'}</h2>
              <button className="btn-cerrar" onClick={cerrarModal}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Título *</label>
                <input
                  type="text"
                  value={nuevoRecordatorio.titulo}
                  onChange={(e) => setNuevoRecordatorio({...nuevoRecordatorio, titulo: e.target.value})}
                  required
                  placeholder="Ej: Clase de Programación"
                />
              </div>

              <div className="form-group">
                <label>Descripción</label>
                <textarea
                  value={nuevoRecordatorio.descripcion}
                  onChange={(e) => setNuevoRecordatorio({...nuevoRecordatorio, descripcion: e.target.value})}
                  placeholder="Detalles adicionales..."
                  rows="3"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Fecha y Hora *</label>
                  <input
                    type="datetime-local"
                    value={nuevoRecordatorio.fechaHora}
                    onChange={(e) => setNuevoRecordatorio({...nuevoRecordatorio, fechaHora: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Tipo</label>
                  <select
                    value={nuevoRecordatorio.tipo}
                    onChange={(e) => setNuevoRecordatorio({...nuevoRecordatorio, tipo: e.target.value})}
                  >
                    <option value="general">General</option>
                    <option value="clase">Clase</option>
                    <option value="examen">Examen</option>
                    <option value="entrega">Entrega</option>
                    <option value="evento">Evento</option>
                  </select>
                </div>
              </div>

              <div className="modal-botones">
                <button type="button" className="btn-cancelar" onClick={cerrarModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn-guardar">
                  {recordatorioEditando ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Recordatorios;