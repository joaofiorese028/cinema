const path = require('path');
const express = require('express');

const clientesRoutes = require('./Cinenma/src/routes/clientes');
const filmesRoutes = require('./Cinenma/src/routes/filmes');
const teatroRoutes = require('./Cinenma/src/routes/teatro');
const combosRoutes = require('./Cinenma/src/routes/combos');
const cinemasRoutes = require('./Cinenma/src/routes/cinemas');

const app = express();
const publicDir = path.join(__dirname, 'Cinenma', 'public');

app.use(express.json());
app.use(express.static(publicDir));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/api/clientes', clientesRoutes);
app.use('/api/filmes', filmesRoutes);
app.use('/api/teatro', teatroRoutes);
app.use('/api/combos', combosRoutes);
app.use('/api/cinemas', cinemasRoutes);

app.get('/', (_req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Cinema rodando em http://localhost:${PORT}`);
});
