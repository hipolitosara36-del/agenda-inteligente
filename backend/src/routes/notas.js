const express = require('express');
const router = express.Router();
const notasController = require('../controllers/notasController');

router.get('/', notasController.obtenerTodas);
router.post('/', notasController.crear);
router.put('/:id', notasController.actualizar);
router.delete('/:id', notasController.eliminar);

module.exports = router;