

const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.status(200).send(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hola Mundo DevOps</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .card {
      background: rgba(255, 255, 255, 0.97);
      padding: 3rem 4rem;
      border-radius: 20px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      text-align: center;
      max-width: 480px;
    }
    .emoji { font-size: 4rem; margin-bottom: 0.5rem; }
    h1 {
      font-size: 2.5rem;
      background: linear-gradient(135deg, #667eea, #764ba2);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      margin-bottom: 0.5rem;
    }
    p { color: #555; font-size: 1.05rem; line-height: 1.6; }
    .badge {
      display: inline-block;
      margin-top: 1.5rem;
      padding: 0.4rem 1rem;
      background: #eef2ff;
      color: #4f46e5;
      border-radius: 999px;
      font-size: 0.85rem;
      font-weight: 600;
    }
    .footer { margin-top: 1.5rem; font-size: 0.8rem; color: #999; }
  </style>
</head>
<body>
  <div class="card">
    <div class="emoji">🚀</div>
    <h1>Hola Mundo</h1>
    <p>Aplicación desplegada automáticamente con un pipeline de CI/CD: GitHub Actions, Docker Hub y Render.</p>
    <div class="badge">✓ Deploy automático activo</div>
    <div class="footer">Practica Final DevOps &middot; ITLA</div>
  </div>
</body>
</html>`);
});

app.get('/api', (req, res) => {
  res.status(200).json({ mensaje: 'Hola Mundo' });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
  });
}

module.exports = app;

