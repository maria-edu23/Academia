const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

const MembroController = require('../controllers/MembroController');

router.get('/', MembroController.store);

router.post('/', MembroController.store);

router.post('/:id/editar', MembroController.update);

router.post('/:id/deletar', MembroController.destroy);

module.exports = router;
