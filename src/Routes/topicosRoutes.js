
const express = require('express');
const router = express.Router();

const topicoControllers = require('../Controllers/topicosControllers');

router.get('/', topicoControllers.listarTodos);

router.get('/:idt', topicoControllers.buscarPorId);

router.post('/', topicoControllers.criar);

router.put('/:idt', topicoControllers.atualizar);

router.delete('/:idt', topicoControllers.deletar);

module.exports = router;