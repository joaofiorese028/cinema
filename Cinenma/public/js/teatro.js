async function carregarTeatro() {
  const lista = document.getElementById('lista-teatro');
  if (!lista) {
    return;
  }

  try {
    const pecas = await api('/teatro');
    lista.innerHTML = pecas
      .map(
        (peca) => `
          <article class="teatro-card">
            <img src="${peca.imagem}" alt="${peca.titulo}">
            <h3>${peca.titulo}</h3>
            <p>${peca.categoria}</p>
            <p>${peca.descricao}</p>
          </article>
        `
      )
      .join('');
  } catch (erro) {
    lista.innerHTML = `<p class="feedback erro">${erro.message}</p>`;
  }
}

carregarTeatro();
