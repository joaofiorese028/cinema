async function carregarCinemas() {
  const lista = document.getElementById('lista-cinemas');
  if (!lista) {
    return;
  }

  try {
    const cinemas = await api('/cinemas');
    lista.innerHTML = cinemas
      .map(
        (cinema) => `
          <article class="cinema-card">
            <h3>${cinema.nome}</h3>
            <p>${cinema.local}</p>
          </article>
        `
      )
      .join('');
  } catch (erro) {
    lista.innerHTML = `<p class="feedback erro">${erro.message}</p>`;
  }
}

carregarCinemas();
