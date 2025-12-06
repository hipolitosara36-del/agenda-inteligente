const express = require('express');
const router = express.Router();
const recordatoriosController = require('../controllers/recordatoriosController');

// Rutas CRUD para recordatorios
router.get('/', recordatoriosController.obtenerTodos);
router.post('/', recordatoriosController.crear);
router.put('/:id', recordatoriosController.actualizar);
router.delete('/:id', recordatoriosController.eliminar);

module.exports = router;