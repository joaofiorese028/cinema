const API_BASE = '/api';

async function api(caminho, opcoes = {}) {
  const resposta = await fetch(API_BASE + caminho, {
    method: opcoes.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(opcoes.headers || {})
    },
    body: opcoes.body ? JSON.stringify(opcoes.body) : undefined
  });

  const texto = await resposta.text();
  const dados = texto ? JSON.parse(texto) : null;

  if (!resposta.ok) {
    throw new Error((dados && dados.erro) || `Erro na requisicao (${resposta.status}).`);
  }

  return dados;
}
