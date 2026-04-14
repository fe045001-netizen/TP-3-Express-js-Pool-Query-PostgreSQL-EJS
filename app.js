const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const indexRoutes = require('./routes/index.js');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// EJS
app.set('view engine', 'ejs');
app.set('views', path.resolve('views'));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.resolve('public')));

// Routes
app.use('/', indexRoutes);

// 404
app.use((_, res) =>
  res.status(404).render('pages/home', {
    title: 'Page non trouvée',
    users: [],
    error: '404 – Ressource introuvable'
  })
);

// Start server
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});