import { body, validationResult } from 'express-validator';

const validateUser = [
  body('nom').isLength({ min: 2 }).trim(),
  body('email').isEmail().normalizeEmail(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render('pages/home', {
        title: 'Erreur',
        users: [], 
        error: errors.array().map(e => e.msg).join(', ')
      });
    }
    next();
  }
];