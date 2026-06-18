const express = require('express');
const path = require('path');
const clientesRoutes = require('./src/routes/clientes'); // 

const app = express();

// Middleware para o servidor entender JSON enviado pelo Front-end (req.body)
app.use(express.json());

// Serve os arquivos da pasta public (onde está o seu HTML do cinema)
app.use(express.static(path.join(__dirname, 'public')));

// Rota base da API de clientes 
app.use('/api/clientes', clientesRoutes); // 

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor do Cinema rodando com sucesso em http://localhost:${PORT}`);
});