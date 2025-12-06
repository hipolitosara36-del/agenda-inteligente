
const express = require('express');
const router = express.Router();
const tareasController = require('../controllers/tareasController');

// Rutas CRUD
router.get('/', tareasController.obtenerTodas);
router.post('/', tareasController.crear);
router.put('/:id', tareasController.actualizar);
router.delete('/:id', tareasController.eliminar);

module.exports = router;