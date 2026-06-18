async function carregarCombos() {
  const lista = document.getElementById('lista-combos');
  if (!lista) {
    return;
  }

  try {
    const combos = await api('/combos');
    lista.innerHTML = combos
      .map(
        (combo) => `
          <article class="combo-card">
            <img src="${combo.imagem}" alt="${combo.nome}">
            <h3>${combo.nome}</h3>
            <p>${combo.itens}</p>
            <p class="preco">${combo.preco}</p>
          </article>
        `
      )
      .join('');
  } catch (erro) {
    lista.innerHTML = `<p class="feedback erro">${erro.message}</p>`;
  }
}

carregarCombos();
