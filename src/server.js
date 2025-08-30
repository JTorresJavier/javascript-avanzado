const express = require('express');
const productsRouter = require('./routers/products.router');
const cartsRouter = require('./routers/carts.router');

const app = express();
app.use(express.json());

app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

// ping simple para probar
app.get('/health', (_, res) => res.send('ok'));

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.statusCode || 500;
  res.status(status).json({ status: 'error', error: err.message || 'Internal Server Error' });
});

const PORT = 8080;
// Si estás en Git Bash/WSL/Docker y tenés problemas, descomentá la siguiente línea:
// const HOST = '0.0.0.0';

app.listen(PORT/*, HOST*/, () => {
  console.log(`✅ API escuchando en http://localhost:${PORT}`);
});