const express = require('express');
const router = express.Router();
const { query } = require('../config/db.js');

// GET /
router.get('/', async (req, res) => {
  try {
    const { rows } = await query(
      'SELECT id, nom, prenom, email FROM contacts ORDER BY id DESC LIMIT 10'
    );
    res.render('pages/home', {
      title: 'Accueil',
      users: rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).render('pages/home', {
      title: 'Erreur',
      users: [],
      error: 'Erreur serveur'
    });
  }
});

// POST create
router.post('/users', async (req, res) => {
  const { nom, prenom, email } = req.body;

  try {
    await query(
      'INSERT INTO contacts (nom, prenom, email) VALUES ($1, $2, $3)',
      [nom, prenom, email]
    );
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).render('pages/home', {
      title: 'Erreur',
      users: [],
      error: 'Échec de création'
    });
  }
});

// UPDATE
router.post('/users/:id/edit', async (req, res) => {
  const { id } = req.params;
  const { nom, prenom, email } = req.body;

  try {
    await query(
      'UPDATE contacts SET nom=$1, prenom=$2, email=$3 WHERE id=$4',
      [nom, prenom, email, id]
    );
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Erreur de mise à jour');
  }
});

// DELETE
router.post('/users/:id/delete', async (req, res) => {
  const { id } = req.params;

  try {
    await query('DELETE FROM contacts WHERE id=$1', [id]);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Erreur de suppression');
  }
});

module.exports = router;