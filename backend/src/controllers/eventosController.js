const { db } = require('../config/firebase');

exports.obtenerTodos = async (req, res) => {
  try {
    const snapshot = await db.collection('eventos').orderBy('fecha', 'asc').get();
    const eventos = [];
    snapshot.forEach(doc => {
      eventos.push({ id: doc.id, ...doc.data() });
    });
    res.json(eventos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.crear = async (req, res) => {
  try {
    const { titulo, fecha, horaInicio, horaFin, tipo, descripcion } = req.body;
    const docRef = await db.collection('eventos').add({
      titulo,
      fecha,
      horaInicio,
      horaFin: horaFin || '',
      tipo: tipo || 'evento',
      descripcion: descripcion || '',
      createdAt: new Date().toISOString()
    });
    res.status(201).json({ id: docRef.id, mensaje: 'Evento creado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection('eventos').doc(id).update(req.body);
    res.json({ mensaje: 'Evento actualizado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection('eventos').doc(id).delete();
    res.json({ mensaje: 'Evento eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};