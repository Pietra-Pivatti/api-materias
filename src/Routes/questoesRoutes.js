const express = require('express');
const router = express.Router();

const questoesControllers = require('../Controllers/questoesControllers');

router.get('/', questoesControllers.listarTodos);

router.get('/:idc', questoesControllers.buscarPorId);

router.get('/enunciado/:topicoid', questoesControllers.exibePorTopico);

router.get('/palavra/:palavra', questoesControllers.buscarPorPalavra);

router.get('/view/exibir/visao', questoesControllers.listarView);

router.get('/geografia/topicos', questoesControllers.listarGeografia);

router.get('/ingles/topicos', questoesControllers.listarIngles);

router.get('/geografia/meioambiente', questoesControllers.listarMeioA);

router.get('/ingles/simplepresent', questoesControllers.listarSimpleP);

router.post('/', questoesControllers.criar);

router.put('/:idc', questoesControllers.atualizar);

router.delete('/:idc', questoesControllers.deletar);

module.exports = router;