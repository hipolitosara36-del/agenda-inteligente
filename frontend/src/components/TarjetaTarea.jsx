import { Trash2, Edit, Check } from 'lucide-react';

function TarjetaTarea({ tarea, onEditar, onEliminar, onToggle }) {
  return (
    <div className={`tarea-card ${tarea.estatus === 'completada' ? 'completada' : ''}`}>
      <div className="tarea-header">
        <div className="tarea-titulo-container">
          <h3>{tarea.titulo}</h3>
          <span 
            className="prioridad-badge"
            style={{ 
              backgroundColor: tarea.prioridad === 'alta' ? '#ef4444' : 
                              tarea.prioridad === 'media' ? '#f59e0b' : '#10b981' 
            }}
          >
            {tarea.prioridad}
          </span>
        </div>
        <button className="btn-check" onClick={() => onToggle(tarea)}>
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
          <button className="btn-icono btn-editar" onClick={() => onEditar(tarea)}>
            <Edit size={16} />
          </button>
          <button className="btn-icono btn-eliminar" onClick={() => onEliminar(tarea.id)}>
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TarjetaTarea;