// =====================================================
// backend/src/server.js
// Servidor principal de Express con todas las rutas
// =====================================================

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ===== MIDDLEWARES =====
app.use(cors()); // Permitir peticiones desde el frontend
app.use(express.json()); // Parsear JSON en el body

// ===== RUTA PRINCIPAL =====
app.get('/', (req, res) => {
  res.json({ 
    mensaje: '🚀 API Agenda Inteligente funcionando correctamente',
    version: '1.0.0',
    endpoints: {
      tareas: '/api/tareas',
      recordatorios: '/api/recordatorios',
      notas: '/api/notas',
      eventos: '/api/eventos'
    }
  });
});

// ===== RUTAS DE LA API =====
app.use('/api/tareas', require('./routes/tareas'));
app.use('/api/recordatorios', require('./routes/recordatorios'));
app.use('/api/notas', require('./routes/notas'));
app.use('/api/eventos', require('./routes/eventos'));

// ===== MANEJO DE RUTAS NO ENCONTRADAS =====
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Ruta no encontrada',
    ruta: req.url 
  });
});

// ===== MANEJO DE ERRORES =====
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    error: 'Error interno del servidor',
    mensaje: err.message 
  });
});

// ===== INICIAR SERVIDOR =====
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
  ========================================
  🚀 Servidor corriendo en puerto ${PORT}
  📡 http://localhost:${PORT}
  ========================================
  `);
});
