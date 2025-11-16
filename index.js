const express = require('express');
const app = express();
const { init } = require('./db/connection');

init(); // aplica schema

app.use(express.json());

app.get('/', (req, res) => res.send('API Mercadinho Online'));
app.use('/clientes', require('./routes/clientes'));
app.use('/produtos', require('./routes/produtos'));
app.use('/vendas', require('./routes/vendas'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));