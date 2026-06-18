const filmes = [
  {
    id: 1,
    titulo: 'O Diabo Veste Prada',
    genero: 'Comedia/Drama',
    duracao: '1h 49min',
    imagem: 'img/diabo e prada.png',
    destaque: true,
    descricao: 'Moda, ambicao e humor em um classico querido do cinema.'
  },
  {
    id: 2,
    titulo: 'Mortal Kombat',
    genero: 'Acao/Fantasia',
    duracao: '1h 58min',
    imagem: 'img/Kombat.png',
    destaque: true,
    descricao: 'Guerreiros lendarios entram em batalha para salvar os reinos.'
  },
  {
    id: 3,
    titulo: 'Michael',
    genero: 'Drama/Musical',
    duracao: '2h 15min',
    imagem: 'img/Michael.png',
    destaque: true,
    descricao: 'Uma experiencia inspirada na trajetoria do Rei do Pop.'
  },
  {
    id: 4,
    titulo: 'Angry Birds',
    genero: 'Animacao',
    duracao: '1h 28min',
    imagem: 'img/angry.png',
    destaque: false,
    descricao: 'Diversao para toda a familia com muita aventura.'
  }
];

const pecas = [
  {
    id: 1,
    titulo: 'O Fantasma da Opera',
    categoria: 'Musical',
    imagem: 'img/the phantom of the opera 2004.jpeg',
    descricao: 'Um classico teatral com drama, musica e romance.'
  },
  {
    id: 2,
    titulo: 'Romeu e Julieta',
    categoria: 'Drama',
    imagem: 'img/The Wizard of Oz poster.jpeg',
    descricao: 'Uma releitura cenica com emocao e poesia.'
  },
  {
    id: 3,
    titulo: 'A Bela e a Fera',
    categoria: 'Fantasia',
    imagem: 'img/Lisa Frankenstein, Zelda Williams, 2024.jpeg',
    descricao: 'Espetaculo para toda a familia com visual marcante.'
  }
];

const combos = [
  {
    id: 1,
    nome: 'Combo Familia',
    itens: '2 pipocas grandes + 4 bebidas',
    preco: 'R$ 39,90',
    imagem: 'img/combo1.jpg'
  },
  {
    id: 2,
    nome: 'Combo Casal',
    itens: '1 pipoca media + 2 bebidas',
    preco: 'R$ 24,90',
    imagem: 'img/Cinzeiro.png'
  },
  {
    id: 3,
    nome: 'Combo Snack',
    itens: '1 pipoca pequena + 1 bebida',
    preco: 'R$ 16,90',
    imagem: 'img/Imagem colada.png'
  }
];

const cinemas = [
  { id: 1, nome: 'Cinema Center', local: 'Centro - Cachoeiro' },
  { id: 2, nome: 'Cine Sul', local: 'Shopping Sul' },
  { id: 3, nome: 'Movie Star', local: 'Gilberto Machado' }
];

const clientes = [
  { id: 1, nome: 'Ana Souza', email: 'ana@email.com', senha: '123456' },
  { id: 2, nome: 'Carlos Lima', email: 'carlos@email.com', senha: '123456' }
];

module.exports = {
  filmes,
  pecas,
  combos,
  cinemas,
  clientes
};
