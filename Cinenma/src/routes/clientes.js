const express = require('express');

const { clientes } = require('../db/data');
const { validarCliente } = require('../validators/cliente.validator');

const router = express.Router();

router.get('/', (_req, res) => {
  const clientesSemSenha = clientes.map(({ senha, ...cliente }) => cliente);
  res.json(clientesSemSenha);
});

router.post('/', (req, res) => {
  const erro = validarCliente(req.body);
  if (erro) {
    return res.status(400).json({ erro });
  }

  const emailExiste = clientes.some((cliente) => cliente.email === req.body.email);
  if (emailExiste) {
    return res.status(400).json({ erro: 'Ja existe cliente cadastrado com este e-mail.' });
  }

  const novoCliente = {
    id: clientes.length ? clientes[clientes.length - 1].id + 1 : 1,
    nome: req.body.nome.trim(),
    email: req.body.email.trim().toLowerCase(),
    senha: req.body.senha
  };

  clientes.push(novoCliente);

  res.status(201).json({
    id: novoCliente.id,
    nome: novoCliente.nome,
    email: novoCliente.email
  });
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const indice = clientes.findIndex((cliente) => cliente.id === id);

  if (indice === -1) {
    return res.status(404).json({ erro: 'Cliente nao encontrado.' });
  }

  clientes.splice(indice, 1);
  res.json({ mensagem: 'Cliente removido com sucesso.' });
});

module.exports = router;
