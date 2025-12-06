const { db } = require('../config/firebase');

exports.obtenerTodas = async (req, res) => {
  try {
    const snapshot = await db.collection('notas').orderBy('createdAt', 'desc').get();
    const notas = [];
    snapshot.forEach(doc => {
      notas.push({ id: doc.id, ...doc.data() });
    });
    res.json(notas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.crear = async (req, res) => {
  try {
    const { titulo, contenido, materia, color } = req.body;
    const docRef = await db.collection('notas').add({
      titulo,
      contenido,
      materia: materia || '',
      color: color || '#ffffff',
      etiquetas: [],
      createdAt: new Date().toISOString()
    });
    res.status(201).json({ id: docRef.id, mensaje: 'Nota creada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection('notas').doc(id).update(req.body);
    res.json({ mensaje: 'Nota actualizada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection('notas').doc(id).delete();
    res.json({ mensaje: 'Nota eliminada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};