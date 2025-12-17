const express = require('express');
const router = express.Router();
const MatriculaController = require('../controllers/MatriculaController');


// Criar matrícula (POST do modal)
router.post('/', MatriculaController.store);

// Editar matrícula (POST do modal)
router.post('/:id/editar', MatriculaController.update);

// Deletar matrícula
router.post('/:id/deletar', MatriculaController.destroy);

// Retornar matrícula em JSON
router.get('/:id/json', MatriculaController.json);

module.exports = router;
