const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// 🔥 IMPORTANTE: tem que vir antes das rotas
app.use(cors({
  origin: '*'
}));

app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '11040230',
  database: 'concursosantos'
});

app.get('/inscritos', (req, res) => {
  db.query('SELECT * FROM inscritos', (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json(result);
  });
});

app.listen(3000, () => {
  console.log('Rodando em http://localhost:3000');
});