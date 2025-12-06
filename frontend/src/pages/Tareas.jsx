import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit, Check, X, Filter, Search } from 'lucide-react';
import { crearTarea, obtenerTareas, actualizarTarea, eliminarTarea } from '../services/firebase';
import '../styles/Tareas.css';

function Tareas() {
  const [tareas, setTareas] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [tareaEditando, setTareaEditando] = useState(null);
  const [filtro, setFiltro] = useState('todas');
  const [busqueda, setBusqueda] = useState('');
  const [loading, setLoading] = useState(true);
  const [nuevaTarea, setNuevaTarea] = useState({
    titulo: '',
    descripcion: '',
    fecha: '',
    prioridad: 'media',
    materia: ''
  });

  useEffect(() => {
    cargarTareas();
  }, []);

  const cargarTareas = async () => {
    setLoading(true);
    const tareasData = await obtenerTareas();
    setTareas(tareasData);
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (tareaEditando) {
      const resultado = await actualizarTarea(tareaEditando.id, nuevaTarea);
      if (resultado.success) {
        await cargarTareas();
        cerrarModal();
      }
    } else {
      const resultado = await crearTarea(nuevaTarea);
      if (resultado.success) {
        await cargarTareas();
        cerrarModal();
      }
    }
  };

  const cerrarModal = () => {
    setMostrarModal(false);
    setTareaEditando(null);
    setNuevaTarea({
      titulo: '',
      descripcion: '',
      fecha: '',
      prioridad: 'media',
      materia: ''
    });
  };

  const abrirEditar = (tarea) => {
    setTareaEditando(tarea);
    setNuevaTarea({
      titulo: tarea.titulo,
      descripcion: tarea.descripcion,
      fecha: tarea.fecha,
      prioridad: tarea.prioridad,
      materia: tarea.materia
    });
    setMostrarModal(true);
  };

  const toggleEstatus = async (tarea) => {
    const nuevoEstatus = tarea.estatus === 'pendiente' ? 'completada' : 'pendiente';
    await actualizarTarea(tarea.id, { estatus: nuevoEstatus });
    await cargarTareas();
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta tarea?')) {
      await eliminarTarea(id);
      await cargarTareas();
    }
  };

  const tareasFiltradas = tareas.filter(tarea => {
    const cumpleFiltro = filtro === 'todas' || tarea.estatus === filtro;
    const cumpleBusqueda = tarea.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
                           tarea.descripcion.toLowerCase().includes(busqueda.toLowerCase());
    return cumpleFiltro && cumpleBusqueda;
  });

  const estadisticas = {
    pendientes: tareas.filter(t => t.estatus === 'pendiente').length,
    completadas: tareas.filter(t => t.estatus === 'completada').length,
    total: tareas.length
  };

  const getPrioridadColor = (prioridad) => {
    const colores = {
      alta: '#ef4444',
      media: '#f59e0b',
      baja: '#10b981'
    };
    return colores[prioridad] || colores.media;
  };

  if (loading) {
    return <div className="loading-container">Cargando tareas...</div>;
  }

  return (
    <div className="tareas-container">
      <header className="tareas-header">
        <div>
          <h1>📝 Mis Tareas</h1>
          <p>Organiza y gestiona tus actividades académicas</p>
        </div>
        <button className="btn-agregar" onClick={() => setMostrarModal(true)}>
          <Plus size={20} />
          Nueva Tarea
        </button>
      </header>

      <div className="estadisticas">
        <div className="stat-card">
          <span className="stat-numero">{estadisticas.pendientes}</span>
          <span className="stat-label">Pendientes</span>
        </div>
        <div className="stat-card">
          <span className="stat-numero">{estadisticas.completadas}</span>
          <span className="stat-label">Completadas</span>
        </div>
        <div className="stat-card">
          <span className="stat-numero">{estadisticas.total}</span>
          <span className="stat-label">Total</span>
        </div>
      </div>

      <div className="controles">
        <div className="busqueda">
          <Search size={20} />
          <input
            type="text"
            placeholder="Buscar tareas..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        
        <div className="filtros">
          <Filter size={20} />
          <select value={filtro} onChange={(e) => setFiltro(e.target.value)}>
            <option value="todas">Todas</option>
            <option value="pendiente">Pendientes</option>
            <option value="completada">Completadas</option>
          </select>
        </div>
      </div>

      <div className="tareas-grid">
        {tareasFiltradas.length === 0 ? (
          <div className="sin-tareas">
            <p>No hay tareas que mostrar</p>
            <button className="btn-crear-primera" onClick={() => setMostrarModal(true)}>
              Crear primera tarea
            </button>
          </div>
        ) : (
          tareasFiltradas.map(tarea => (
            <div 
              key={tarea.id} 
              className={`tarea-card ${tarea.estatus === 'completada' ? 'completada' : ''}`}
            >
              <div className="tarea-header">
                <div className="tarea-titulo-container">
                  <h3>{tarea.titulo}</h3>
                  <span 
                    className="prioridad-badge"
                    style={{ backgroundColor: getPrioridadColor(tarea.prioridad) }}
                  >
                    {tarea.prioridad}
                  </span>
                </div>
                <button 
                  className="btn-check"
                  onClick={() => toggleEstatus(tarea)}
                  title={tarea.estatus === 'pendiente' ? 'Marcar como completada' : 'Marcar como pendiente'}
                >
                  {tarea.estatus === 'completada' ? <Check size={20} /> : <div className="check-empty" />}
                </button>
              </div>
              
              <p className="tarea-descripcion">{tarea.descripcion}</p>
              
              {tarea.materia && (
                <span className="tarea-materia">📚 {tarea.materia}</span>
              )}
              
              <div className="tarea-footer">
                <span className="tarea-fecha">📅 {tarea.fecha}</span>
                <div className="tarea-acciones">
                  <button 
                    className="btn-icono btn-editar"
                    onClick={() => abrirEditar(tarea)}
                    title="Editar"
                  >
                    <Edit size={16} />
                  </button>
                  <button 
                    className="btn-icono btn-eliminar"
                    onClick={() => handleEliminar(tarea.id)}
                    title="Eliminar"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {mostrarModal && (
        <div className="modal-overlay" onClick={cerrarModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{tareaEditando ? 'Editar Tarea' : 'Nueva Tarea'}</h2>
              <button className="btn-cerrar" onClick={cerrarModal}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Título *</label>
                <input
                  type="text"
                  value={nuevaTarea.titulo}
                  onChange={(e) => setNuevaTarea({...nuevaTarea, titulo: e.target.value})}
                  required
                  placeholder="Ej: Estudiar para examen de matemáticas"
                />
              </div>

              <div className="form-group">
                <label>Descripción</label>
                <textarea
                  value={nuevaTarea.descripcion}
                  onChange={(e) => setNuevaTarea({...nuevaTarea, descripcion: e.target.value})}
                  placeholder="Detalles de la tarea..."
                  rows="3"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Fecha *</label>
                  <input
                    type="date"
                    value={nuevaTarea.fecha}
                    onChange={(e) => setNuevaTarea({...nuevaTarea, fecha: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Prioridad</label>
                  <select
                    value={nuevaTarea.prioridad}
                    onChange={(e) => setNuevaTarea({...nuevaTarea, prioridad: e.target.value})}
                  >
                    <option value="baja">Baja</option>
                    <option value="media">Media</option>
                    <option value="alta">Alta</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Materia</label>
                <input
                  type="text"
                  value={nuevaTarea.materia}
                  onChange={(e) => setNuevaTarea({...nuevaTarea, materia: e.target.value})}
                  placeholder="Ej: Matemáticas, Historia, Programación..."
                />
              </div>

              <div className="modal-botones">
                <button type="button" className="btn-cancelar" onClick={cerrarModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn-guardar">
                  {tareaEditando ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Tareas;