// Função api blindada contra respostas vazias ou HTML (public/clientes.html)
async function api(caminho, opcoes = {}) {
    const resposta = await fetch(API_BASE + caminho, {
        method: opcoes.method || 'GET',
        headers: { 'Content-Type': 'application/json' },
        body: opcoes.body ? JSON.stringify(opcoes.body) : undefined
    });

    // 1. Pega a resposta primeiro como texto puro
    const texto = await resposta.text();
    
    // 2. Tenta converter para JSON apenas se houver conteúdo no texto
    let dados = {};
    if (texto) {
        try {
            dados = JSON.parse(texto);
        } catch (e) {
            // Se não for JSON (for um erro HTML do servidor, por exemplo)
            throw new Error('O servidor respondeu com um formato inválido (HTML/Texto).');
        }
    }

    // 3. Se a requisição falhou (status 400, 404, 500), joga o erro na tela
    if (!resposta.ok) {
        throw new Error(dados.erro || 'Erro na requisição com status ' + resposta.status);
    }

    return dados;
}