const express = require('express');
const router = express.Router();
const PlanoController = require('../controllers/PlanoController');

// Listar todos os planos
router.get('/', PlanoController.store);

// Criar novo plano
router.post('/', PlanoController.store);

// Editar plano
router.post('/:id/editar', PlanoController.update);

// Deletar plano
router.post('/:id/deletar', PlanoController.destroy);

module.exports = router;
