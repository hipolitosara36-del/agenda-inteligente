const express = require('express');
const router = express.Router();
const eventosController = require('../controllers/eventosController');

router.get('/', eventosController.obtenerTodos);
router.post('/', eventosController.crear);
router.put('/:id', eventosController.actualizar);
router.delete('/:id', eventosController.eliminar);

module.exports = router;