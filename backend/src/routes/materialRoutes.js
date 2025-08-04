const { Router } = require('express');
const { body } = require('express-validator');
const MaterialController = require('../controllers/MaterialController');
const AuthMiddleware = require('../middlewares/authMiddleware');
const ValidationMiddleware = require('../middlewares/validationMiddleware');

const router = Router();
const materialController = new MaterialController();

// Rotas públicas
// Listar todos os materiais
router.get('/', (req, res, next) => materialController.listAll(req, res, next));

// Buscar material por ID
router.get('/:id', (req, res, next) => materialController.getById(req, res, next));

// Rotas protegidas
router.use(AuthMiddleware.authenticate);

// Criar material
router.post(
  '/',
  [
    body('nome').notEmpty().withMessage('Nome é obrigatório'),
    body('categoria')
      .isIn(['organico', 'seco', 'eletronico', 'outros'])
      .withMessage('Categoria inválida'),
    ValidationMiddleware.handleValidationErrors
  ],
  (req, res, next) => materialController.create(req, res, next)
);

// Atualizar material
router.put(
  '/:id',
  [
    body('nome').optional().notEmpty().withMessage('Nome não pode ser vazio'),
    body('categoria')
      .optional()
      .isIn(['organico', 'seco', 'eletronico', 'outros'])
      .withMessage('Categoria inválida'),
    ValidationMiddleware.handleValidationErrors
  ],
  (req, res, next) => materialController.update(req, res, next)
);

// Deletar material
router.delete('/:id', (req, res, next) => materialController.delete(req, res, next));

module.exports = router;