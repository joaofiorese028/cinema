// Simula o banco de dados de filmes na memória do servidor
const filmes = [
  { id: 1, titulo: 'O Diabo Veste Prada', genero: 'Moda', duracao: 148 },
  { id: 2, titulo: 'Mortal Kombat', genero: 'Ação', duracao: 88 },
  { id: 3, titulo: 'Michael', genero: 'Documentário', duracao: 88 },
  { id: 3, titulo: 'Angry Birds', genero: 'Animação', duracao: 88 }

];

module.exports = { filmes };

// Simulação de banco de dados usando arrays em memória (Baseado na pág. 21 do PDF)
const clientes = [
  { id: 1, nome: 'Ana Souza', email: 'ana@email.com', senha: '123456' }, // [cite: 161]
  { id: 2, nome: 'Carlos Lima', email: 'carlos@email.com', senha: '123456' } // [cite: 161]
];

module.exports = { clientes };