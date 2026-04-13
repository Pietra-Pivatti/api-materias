
const questoesModels = require('../Models/questoesModels');

async function listarTodos(req, res) {
  try {
    const questoes = await questoesModels.listarTodos();
    res.status(200).json(questoes);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao listar questoes', 
      erro: erro.message 
    });
  }
}

async function buscarPorId(req, res) {
  try {
    const idc = parseInt(req.params.idc);
    
    if (isNaN(idc)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    const questoes = await questoesModels.buscarPorId(idc);
    
    if (questoes) {
      res.status(200).json(questoes);
    } else {
      res.status(404).json({ 
        mensagem: `Questao ${idc} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar questao',
      erro: erro.message 
    });
  }
}

async function criar(req, res) {
  try {
    const { topicoid, enunciado, resposta, link_b, dtinclusao } = req.body;
    
    // Validações
    if (!topicoid || !enunciado || !resposta || !link_b || !dtinclusao) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }

    
    const novoQuestoes = await questoesModels.criar({ 
      topicoid,
      enunciado,
      resposta,
      link_b,
      dtinclusao
    });
    
    res.status(201).json(novoQuestoes);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao criar questao',
      erro: erro.message 
    });
  }
}

async function atualizar(req, res) {
  try {
    const idc = parseInt(req.params.idc);
    const { topicoid, enunciado, resposta, link_b, dtinclusao } = req.body;
    
    if (isNaN(idc)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    if (!topicoid || !enunciado || !resposta || !link_b || !dtinclusao) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }
    
    const questoesAtualizado = await questoesModels.atualizar(idc, { 
      topicoid,
      enunciado,
      resposta,
      link_b,
      dtinclusao
    });
    
    if (questoesAtualizado) {
      res.status(200).json(questoesAtualizado);
    } else {
      res.status(404).json({ 
        mensagem: `Questao ${idc} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao atualizar questao',
      erro: erro.message 
    });
  }
}

async function deletar(req, res) {
  try {
    const idc = parseInt(req.params.idc);
    
    if (isNaN(idc)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    const deletado = await questoesModels.deletar(idc);
    
    if (deletado) {
      res.status(200).json({ 
        mensagem: `Questao ${idc} removido com sucesso` 
      });
    } else {
      res.status(404).json({ 
        mensagem: `Questao ${idc} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao deletar questao',
      erro: erro.message 
    });
  }
}

async function exibePorTopico(req, res) {
  try {
    const topicoid = parseInt(req.params.topicoid);
    
    if (isNaN(topicoid)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    const questoes = await questoesModels.exibePorTopico(topicoid);
    
    if (questoes) {
      res.status(200).json(questoes);
    } else {
      res.status(404).json({ 
        mensagem: `Questao ${topicoid} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar questao',
      erro: erro.message 
    });
  }
}

async function buscarPorPalavra(req, res) {
  try {
    const palavra = req.params.palavra;
    const questoes = await questoesModels.buscarPorPalavra(palavra);
    res.status(200).json(questoes);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar resposta por palavra',
      erro: erro.message 
    });
  }
}

async function listarView(req, res) {
  try {
    const questoes = await questoesModels.listarView();
    res.status(200).json(questoes);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao listar específicos', 
      erro: erro.message 
    });
  }
}

async function listarGeografia(req, res) {
  try {
    const questoes = await questoesModels.listarGeografia();
    res.status(200).json(questoes);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao listar topicos de geografia', 
      erro: erro.message 
    });
  }
}

async function listarMeioA(req, res) {
  try {
    const questoes = await questoesModels.listarMeioA();
    res.status(200).json(questoes);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao listar topicos de geografia', 
      erro: erro.message 
    });
  }
}

async function listarIngles(req, res) {
  try {
    const questoes = await questoesModels.listarIngles();
    res.status(200).json(questoes);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao listar topicos de ingles', 
      erro: erro.message 
    });
  }
}

async function listarSimpleP(req, res) {
  try {
    const questoes = await questoesModels.listarSimpleP();
    res.status(200).json(questoes);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao listar topicos de geografia', 
      erro: erro.message 
    });
  }
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  exibePorTopico,
  buscarPorPalavra,
  listarView,
  listarGeografia,
  listarIngles,
  listarMeioA,
  listarSimpleP
};