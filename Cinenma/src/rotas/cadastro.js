const express = require('express');
const router = express.Router();
const { clientes } = require('../db/data');
const { validarCliente } = require('../validators/clienteValidator');

// Helper para padronizar erros de validação
const erroValidacao = (res, msg) => res.status(400).json({ erro: msg });

// 1. ROTA POST - CADASTRAR CLIENTE (Baseado nas pág. 16 e 17)
router.post('/', (req, res) => {
  const dados = req.body; // [cite: 146]
  
  // Validação dos campos [cite: 146]
  const erro = validarCliente(dados);
  if (erro) return erroValidacao(res, erro); // [cite: 146]

  // Impede e-mail repetido [cite: 146]
  const emailExiste = clientes.some((c) => c.email === dados.email); // [cite: 146]
  if (emailExiste) {
    return erroValidacao(res, 'Já existe cliente cadastrado com este e-mail.'); // [cite: 146]
  }

  // Criação do ID incremental [cite: 148]
  const novoId = clientes.length ? clientes[clientes.length - 1].id + 1 : 1; // [cite: 148]

  const novoCliente = {
    id: novoId, // [cite: 149]
    nome: dados.nome, // [cite: 149]
    email: dados.email, // [cite: 149]
    senha: dados.senha // [cite: 149]
  };

  clientes.push(novoCliente); // [cite: 149]
  
  // Resposta sem expor a senha no retorno do cadastro
  res.status(201).json({
    id: novoCliente.id, // [cite: 150]
    nome: novoCliente.nome, // [cite: 150]
    email: novoCliente.email // [cite: 150]
  });
});

// 2. ROTA GET - LISTAR CLIENTES (Baseado na pág. 27)
router.get('/', (req, res) => {
  // Remove a senha antes de enviar os clientes para o front-end [cite: 173]
  const clientesSemSenha = clientes.map(({ senha, ...cliente }) => cliente); // [cite: 173]
  res.json(clientesSemSenha); // [cite: 173]
});

// 3. ROTA DELETE - REMOVER CLIENTE (Baseado na pág. 30)
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id); // [cite: 181]
  const indice = clientes.findIndex((c) => c.id === id); // [cite: 181]

  if (indice === -1) {
    return res.status(404).json({ erro: 'Cliente não encontrado.' }); // [cite: 181]
  }

  clientes.splice(indice, 1); // [cite: 181]
  res.json({ mensagem: 'Cliente removido com sucesso.' }); // [cite: 181]
});

module.exports = router;