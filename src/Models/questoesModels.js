
const pool = require('../config/database');

async function listarTodos() {
  const result = await pool.query(
    'SELECT * FROM questoes ORDER BY idc'
  );
  
  return result.rows;
}

async function buscarPorId(idc) {
  const result = await pool.query(
    'SELECT * FROM questoes WHERE idc = $1',
    [idc] 
  );
  return result.rows[0];
}

async function criar(dados) {
  const { topicoid, enunciado, resposta, link_b, dtinclusao } = dados;

  const sql = `
    INSERT INTO questoes (topicoid, enunciado, resposta, link_b, dtinclusao)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
  `;

  const result = await pool.query(
    sql,
    [topicoid, enunciado, resposta, link_b, dtinclusao]
  );
  
  return result.rows[0];
}


async function atualizar(idc, dados) {
  const { topicoid, enunciado, resposta, link_b, dtinclusao } = dados;
  
  const sql = `
    UPDATE questoes
    SET topicoid = $1 , enunciado = $2, resposta = $3, link_b = $4, dtinclusao = $5
    WHERE idc = $6
    RETURNING *
  `;
  
  const result = await pool.query(
    sql,
    [topicoid, enunciado, resposta, link_b, dtinclusao, idc]
  );

  return result.rows[0] || null;
}

async function deletar(idc) {
  const result = await pool.query(
    'DELETE FROM questoes WHERE idc = $1',
    [idc]
  );

  return result.rowCount > 0;
}

async function exibePorTopico(topicoid) {
  const result = await pool.query(
    'SELECT enunciado FROM questoes WHERE topicoid = $1',
    [topicoid]
  );
  return result.rows;
}

async function buscarPorPalavra(palavra) {

    const sql = 'SELECT resposta, enunciado FROM questoes WHERE enunciado ILIKE $1';
    
    const result = await pool.query(
    sql, [`%${palavra}%`]
  );
  
  return result.rows;
}

async function listarView() {
  const result = await pool.query(
    'SELECT * FROM visao1'
  );
  
  return result.rows;
}

async function listarGeografia() {
  const result = await pool.query(
    'select enunciado, resposta from questoes where topicoid in (1, 2, 3, 4)'
  );
  
  return result.rows;
}

async function listarMeioA() {
  const result = await pool.query(
    'select enunciado, resposta from questoes where topicoid = 1'
  );
  
  return result.rows;
}

async function listarIngles() {
  const result = await pool.query(
    'select enunciado, resposta from questoes where topicoid in (5, 6, 7, 8)'
  );
  
  return result.rows;
} 

async function listarSimpleP() {
  const result = await pool.query(
    'select enunciado, resposta from questoes where topicoid = 5'
  );
  
  return result.rows;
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
