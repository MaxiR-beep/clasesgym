const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('.'));

// PostgreSQL (Render provee DATABASE_URL automáticamente)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://localhost:5432/esparta_ftc',
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false,
});

async function inicializarBD() {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS respuestas (
        id SERIAL PRIMARY KEY,
        nombre TEXT,
        dni TEXT,
        email TEXT,
        telefono TEXT,
        objetivo TEXT,
        dias_semana TEXT,
        lesiones TEXT,
        experiencia TEXT,
        tipo_entrenamiento TEXT,
        condiciones_medicas TEXT,
        actividad_diaria TEXT,
        disponibilidad TEXT,
        resultados_3meses TEXT,
        dificultades TEXT,
        preferencias_alimentarias TEXT,
        motivacion TEXT,
        fecha_respuesta TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('Tabla de respuestas creada/verificada en PostgreSQL');
  } finally {
    client.release();
  }
}

// Clientes SSE para tiempo real
let sseClients = [];

function notificarClientes(data) {
  sseClients.forEach(res => {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  });
}

// SSE endpoint
app.get('/api/events', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'Access-Control-Allow-Origin': '*'
  });

  const newClient = res;
  sseClients.push(newClient);

  req.on('close', () => {
    sseClients = sseClients.filter(c => c !== newClient);
  });
});

// Obtener todas las respuestas
app.get('/api/respuestas', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM respuestas ORDER BY fecha_respuesta DESC'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener una respuesta
app.get('/api/respuestas/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM respuestas WHERE id = $1',
      [req.params.id]
    );
    res.json(result.rows[0] || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Guardar nueva respuesta
app.post('/api/respuestas', async (req, res) => {
  const {
    nombre, dni, email, telefono, objetivo, dias_semana, lesiones,
    experiencia, tipo_entrenamiento, condiciones_medicas, actividad_diaria,
    disponibilidad, resultados_3meses, dificultades, preferencias_alimentarias, motivacion
  } = req.body;

  try {
    const result = await pool.query(`
      INSERT INTO respuestas (
        nombre, dni, email, telefono, objetivo, dias_semana, lesiones,
        experiencia, tipo_entrenamiento, condiciones_medicas, actividad_diaria,
        disponibilidad, resultados_3meses, dificultades, preferencias_alimentarias, motivacion
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)
      RETURNING *
    `, [
      nombre, dni, email, telefono, objetivo, dias_semana, lesiones,
      experiencia, tipo_entrenamiento, condiciones_medicas, actividad_diaria,
      disponibilidad, resultados_3meses, dificultades, preferencias_alimentarias, motivacion
    ]);

    const nuevaRespuesta = result.rows[0];
    notificarClientes({ tipo: 'nueva', data: nuevaRespuesta });

    res.json({
      success: true,
      id: nuevaRespuesta.id,
      message: 'Respuesta guardada correctamente'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar respuesta
app.delete('/api/respuestas/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM respuestas WHERE id = $1', [req.params.id]);
    notificarClientes({ tipo: 'eliminada', data: { id: parseInt(req.params.id) } });
    res.json({ success: true, message: 'Respuesta eliminada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Descargar CSV
app.get('/api/descargar-csv', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM respuestas ORDER BY fecha_respuesta DESC'
    );

    if (result.rows.length === 0) {
      res.status(400).json({ error: 'No hay respuestas para descargar' });
      return;
    }

    const headers = Object.keys(result.rows[0]).join(',');
    const csvContent = [
      headers,
      ...result.rows.map(row =>
        Object.values(row).map(val => `"${val}"`).join(',')
      )
    ].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="respuestas_evaluacion.csv"');
    res.send(csvContent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, '0.0.0.0', async () => {
  try {
    await inicializarBD();
  } catch (err) {
    console.error('Error al conectar con PostgreSQL:', err.message);
    console.log('Verificá que DATABASE_URL esté configurada o que PostgreSQL local esté corriendo.');
  }

  const red = Object.values(os.networkInterfaces()).flat().find(i => i.family === 'IPv4' && !i.internal);
  const ip = red ? red.address : 'localhost';
  console.log(`🏋️ Servidor ejecutándose en http://localhost:${PORT}`);
  console.log(`📝 Formulario: http://localhost:${PORT}`);
  console.log(`🔐 Admin: http://localhost:${PORT}/admin.html`);
  if (ip !== 'localhost') {
    console.log(`📱 Desde tu celular: http://${ip}:${PORT}`);
  }
});
