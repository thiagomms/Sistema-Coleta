const { Router } = require('express');
const { body } = require('express-validator');
const AuthController = require('../controllers/AuthController');
const ValidationMiddleware = require('../middlewares/validationMiddleware');
const AuthMiddleware = require('../middlewares/authMiddleware');

const router = Router();
const authController = new AuthController();

// Login
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Email inválido'),
    body('senha').notEmpty().withMessage('Senha é obrigatória'),
    ValidationMiddleware.handleValidationErrors
  ],
  (req, res, next) => authController.login(req, res, next)
);

// Validar token
router.get(
  '/validate',
  AuthMiddleware.authenticate,
  (req, res, next) => authController.validateToken(req, res, next)
);

module.exports = router;