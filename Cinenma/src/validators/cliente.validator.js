function validarCliente(dados = {}) {
  if (!dados.nome || !dados.nome.trim()) {
    return 'O nome e obrigatorio.';
  }

  if (!dados.email || !dados.email.trim()) {
    return 'O e-mail e obrigatorio.';
  }

  if (!dados.email.includes('@')) {
    return 'O e-mail e invalido.';
  }

  if (!dados.senha || dados.senha.length < 6) {
    return 'A senha deve ter pelo menos 6 caracteres.';
  }

  return null;
}

module.exports = { validarCliente };
