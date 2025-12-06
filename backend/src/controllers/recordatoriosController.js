
const { db } = require('../config/firebase');

exports.obtenerTodos = async (req, res) => {
  try {
    const snapshot = await db.collection('recordatorios').orderBy('fechaHora', 'asc').get();
    const recordatorios = [];
    snapshot.forEach(doc => {
      recordatorios.push({ id: doc.id, ...doc.data() });
    });
    res.json(recordatorios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.crear = async (req, res) => {
  try {
    const { titulo, descripcion, fechaHora, tipo } = req.body;
    const docRef = await db.collection('recordatorios').add({
      titulo,
      descripcion: descripcion || '',
      fechaHora,
      tipo: tipo || 'general',
      notificado: false,
      createdAt: new Date().toISOString()
    });
    res.status(201).json({ id: docRef.id, mensaje: 'Recordatorio creado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection('recordatorios').doc(id).update(req.body);
    res.json({ mensaje: 'Recordatorio actualizado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection('recordatorios').doc(id).delete();
    res.json({ mensaje: 'Recordatorio eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};