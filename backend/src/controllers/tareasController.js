// =====================================================
// backend/src/controllers/tareasController.js
// Controlador completo para Tareas
// =====================================================

const { db } = require('../config/firebase');

exports.obtenerTodas = async (req, res) => {
  try {
    const snapshot = await db.collection('tareas')
      .orderBy('fecha', 'asc')
      .get();
    
    const tareas = [];
    snapshot.forEach(doc => {
      tareas.push({ id: doc.id, ...doc.data() });
    });
    
    console.log(`✅ ${tareas.length} tareas obtenidas`);
    res.json(tareas);
  } catch (error) {
    console.error('❌ Error al obtener tareas:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.crear = async (req, res) => {
  try {
    const { titulo, descripcion, fecha, prioridad, materia } = req.body;
    
    // Validación
    if (!titulo || !fecha) {
      return res.status(400).json({ 
        error: 'Título y fecha son requeridos' 
      });
    }
    
    const docRef = await db.collection('tareas').add({
      titulo,
      descripcion: descripcion || '',
      fecha,
      estatus: 'pendiente',
      prioridad: prioridad || 'media',
      materia: materia || '',
      createdAt: new Date().toISOString()
    });
    
    console.log(`✅ Tarea creada: ${titulo} (ID: ${docRef.id})`);
    res.status(201).json({ 
      id: docRef.id, 
      mensaje: 'Tarea creada exitosamente' 
    });
  } catch (error) {
    console.error('❌ Error al crear tarea:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const datosActualizados = {
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    
    await db.collection('tareas').doc(id).update(datosActualizados);
    
    console.log(`✅ Tarea actualizada: ${id}`);
    res.json({ 
      mensaje: 'Tarea actualizada exitosamente',
      id 
    });
  } catch (error) {
    console.error('❌ Error al actualizar tarea:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const { id } = req.params;
    
    await db.collection('tareas').doc(id).delete();
    
    console.log(`✅ Tarea eliminada: ${id}`);
    res.json({ 
      mensaje: 'Tarea eliminada exitosamente',
      id 
    });
  } catch (error) {
    console.error('❌ Error al eliminar tarea:', error);
    res.status(500).json({ error: error.message });
  }
};
