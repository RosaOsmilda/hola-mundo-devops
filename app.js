const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.status(200).json({ mensaje: 'Hola Mundo' });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Solo levantamos el servidor si este archivo se ejecuta directamente
// (evita que el test unitario abra un puerto real)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
  });
}

module.exports = app;
