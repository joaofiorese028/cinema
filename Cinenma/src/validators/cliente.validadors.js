// Validador de dados do cliente (Baseado na pág. 19 do PDF)
function validarCliente(dados) {
  if (!dados.nome) {
    return 'O nome é obrigatório.'; // [cite: 153]
  }
  if (!dados.email) {
    return 'O e-mail é obrigatório.'; // [cite: 154]
  }
  if (!dados.email.includes('@')) {
    return 'O e-mail é inválido.'; // [cite: 155]
  }
  if (!dados.senha) {
    return 'A senha é obrigatória.'; // [cite: 156]
  }
  return null;
}

module.exports = { validarCliente };