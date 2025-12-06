// frontend/src/pages/Notas.jsx
// Página para gestionar notas estilo Google Keep

import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit, X, Search } from 'lucide-react';
import { crearNota, obtenerNotas, actualizarNota, eliminarNota } from '../services/firebase';
import '../styles/Notas.css';

function Notas() {
  const [notas, setNotas] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [notaEditando, setNotaEditando] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [loading, setLoading] = useState(true);
  const [nuevaNota, setNuevaNota] = useState({
    titulo: '',
    contenido: '',
    materia: '',
    color: '#ffffff'
  });

  const colores = [
    { nombre: 'Blanco', valor: '#ffffff' },
    { nombre: 'Amarillo', valor: '#fef3c7' },
    { nombre: 'Verde', valor: '#d1fae5' },
    { nombre: 'Azul', valor: '#dbeafe' },
    { nombre: 'Rosa', valor: '#fce7f3' },
    { nombre: 'Morado', valor: '#e9d5ff' }
  ];

  useEffect(() => {
    cargarNotas();
  }, []);

  const cargarNotas = async () => {
    setLoading(true);
    const notasData = await obtenerNotas();
    setNotas(notasData);
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (notaEditando) {
      await actualizarNota(notaEditando.id, nuevaNota);
    } else {
      await crearNota(nuevaNota);
    }
    
    await cargarNotas();
    cerrarModal();
  };

  const cerrarModal = () => {
    setMostrarModal(false);
    setNotaEditando(null);
    setNuevaNota({
      titulo: '',
      contenido: '',
      materia: '',
      color: '#ffffff'
    });
  };

  const abrirEditar = (nota) => {
    setNotaEditando(nota);
    setNuevaNota({
      titulo: nota.titulo,
      contenido: nota.contenido,
      materia: nota.materia,
      color: nota.color
    });
    setMostrarModal(true);
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Eliminar esta nota?')) {
      await eliminarNota(id);
      await cargarNotas();
    }
  };

  const notasFiltradas = notas.filter(nota => 
    nota.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
    nota.contenido.toLowerCase().includes(busqueda.toLowerCase()) ||
    (nota.materia && nota.materia.toLowerCase().includes(busqueda.toLowerCase()))
  );

  if (loading) {
    return <div className="loading-container">Cargando notas...</div>;
  }

  return (
    <div className="notas-container">
      <header className="notas-header">
        <div>
          <h1>📝 Mis Notas</h1>
          <p>Captura tus ideas y apuntes importantes</p>
        </div>
        <button className="btn-agregar" onClick={() => setMostrarModal(true)}>
          <Plus size={20} />
          Nueva Nota
        </button>
      </header>

      <div className="busqueda-notas">
        <Search size={20} />
        <input
          type="text"
          placeholder="Buscar notas..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      <div className="notas-grid">
        {notasFiltradas.length === 0 ? (
          <div className="sin-notas">
            <p>No hay notas que mostrar</p>
            <button className="btn-crear-primera" onClick={() => setMostrarModal(true)}>
              Crear primera nota
            </button>
          </div>
        ) : (
          notasFiltradas.map(nota => (
            <div 
              key={nota.id} 
              className="nota-card"
              style={{ backgroundColor: nota.color || '#ffffff' }}
            >
              <div className="nota-header">
                <h3>{nota.titulo}</h3>
                <div className="nota-acciones">
                  <button 
                    className="btn-icono-nota"
                    onClick={() => abrirEditar(nota)}
                    title="Editar"
                  >
                    <Edit size={16} />
                  </button>
                  <button 
                    className="btn-icono-nota"
                    onClick={() => handleEliminar(nota.id)}
                    title="Eliminar"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              
              <p className="nota-contenido">{nota.contenido}</p>
              
              {nota.materia && (
                <div className="nota-footer">
                  <span className="nota-materia">📚 {nota.materia}</span>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {mostrarModal && (
        <div className="modal-overlay" onClick={cerrarModal}>
          <div className="modal-content nota-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{notaEditando ? 'Editar Nota' : 'Nueva Nota'}</h2>
              <button className="btn-cerrar" onClick={cerrarModal}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Título *</label>
                <input
                  type="text"
                  value={nuevaNota.titulo}
                  onChange={(e) => setNuevaNota({...nuevaNota, titulo: e.target.value})}
                  required
                  placeholder="Título de la nota"
                />
              </div>

              <div className="form-group">
                <label>Contenido *</label>
                <textarea
                  value={nuevaNota.contenido}
                  onChange={(e) => setNuevaNota({...nuevaNota, contenido: e.target.value})}
                  required
                  placeholder="Escribe tu nota aquí..."
                  rows="6"
                />
              </div>

              <div className="form-group">
                <label>Materia</label>
                <input
                  type="text"
                  value={nuevaNota.materia}
                  onChange={(e) => setNuevaNota({...nuevaNota, materia: e.target.value})}
                  placeholder="Ej: Matemáticas, Historia..."
                />
              </div>

              <div className="form-group">
                <label>Color</label>
                <div className="colores-grid">
                  {colores.map((color, index) => (
                    <button
                      key={index}
                      type="button"
                      className={`color-btn ${nuevaNota.color === color.valor ? 'activo' : ''}`}
                      style={{ backgroundColor: color.valor }}
                      onClick={() => setNuevaNota({...nuevaNota, color: color.valor})}
                      title={color.nombre}
                    />
                  ))}
                </div>
              </div>

              <div className="modal-botones">
                <button type="button" className="btn-cancelar" onClick={cerrarModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn-guardar">
                  {notaEditando ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Notas;