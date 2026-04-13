
const topicosModels = require('../Models/topicosModels');

async function listarTodos(req, res) {
  try {
    const topicos = await topicosModels.listarTodos();
    res.status(200).json(topicos);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao listar topicos', 
      erro: erro.message 
    });
  }
}

async function buscarPorId(req, res) {
  try {
    const idt = parseInt(req.params.idt);
    
    if (isNaN(idt)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    const topicos = await topicosModels.buscarPorId(idt);
    
    if (topicos) {
      res.status(200).json(topicos);
    } else {
      res.status(404).json({ 
        mensagem: `Topico ${idt} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar topico',
      erro: erro.message 
    });
  }
}

async function criar(req, res) {
  try {
    const { disciplina, professor, descricao_t } = req.body;
    
    // Validações
    if (!disciplina || !professor || !descricao_t) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }

    
    const novoTopico = await topicosModels.criar({ 
      disciplina,
      professor,
      descricao_t
    });
    
    res.status(201).json(novoTopico);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao criar topico',
      erro: erro.message 
    });
  }
}

async function atualizar(req, res) {
  try {
    const idt = parseInt(req.params.idt);
    const { disciplina, professor, descricao_t } = req.body;
    
    if (isNaN(idt)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    if (!disciplina || !professor || !descricao_t) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }
    
    const topicoAtualizado = await topicosModels.atualizar(idt, { 
      disciplina, 
      professor, 
      descricao_t
    });
    
    if (topicoAtualizado) {
      res.status(200).json(topicoAtualizado);
    } else {
      res.status(404).json({ 
        mensagem: `Topico ${idt} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao atualizar topico',
      erro: erro.message 
    });
  }
}

async function deletar(req, res) {
  try {
    const idt = parseInt(req.params.idt);
    
    if (isNaN(idt)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    const deletado = await topicosModels.deletar(idt);
    
    if (deletado) {
      res.status(200).json({ 
        mensagem: `Topico ${idt} removido com sucesso` 
      });
    } else {
      res.status(404).json({ 
        mensagem: `Topico ${idt} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao deletar topico',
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
};
