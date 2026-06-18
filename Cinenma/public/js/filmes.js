async function carregarFilmes() {
  const lista = document.getElementById('lista-filmes');
  if (!lista) {
    return;
  }

  try {
    const filmes = await api('/filmes');
    lista.innerHTML = filmes
      .map(
        (filme) => `
          <article class="filme-card">
            <img src="${filme.imagem}" alt="${filme.titulo}">
            <h3>${filme.titulo}</h3>
            <p>${filme.genero} - ${filme.duracao}</p>
            <p>${filme.descricao}</p>
          </article>
        `
      )
      .join('');
  } catch (erro) {
    lista.innerHTML = `<p class="feedback erro">${erro.message}</p>`;
  }
}

carregarFilmes();
