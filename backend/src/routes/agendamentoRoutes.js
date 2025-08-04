const { Router } = require('express');
const { body, query } = require('express-validator');
const AgendamentoController = require('../controllers/AgendamentoController');
const AuthMiddleware = require('../middlewares/authMiddleware');
const ValidationMiddleware = require('../middlewares/validationMiddleware');
const Validators = require('../utils/validators');

const router = Router();
const agendamentoController = new AgendamentoController();

// Rotas públicas

// Criar agendamento (RF001)
router.post(
  '/',
  [
    body('nomeCompleto').notEmpty().withMessage('Nome completo é obrigatório'),
    body('endereco.rua').notEmpty().withMessage('Rua é obrigatória'),
    body('endereco.numero').notEmpty().withMessage('Número é obrigatório'),
    body('endereco.bairro').notEmpty().withMessage('Bairro é obrigatório'),
    body('endereco.cidade').notEmpty().withMessage('Cidade é obrigatória'),
    body('telefone')
      .notEmpty().withMessage('Telefone é obrigatório')
      .custom(Validators.isValidPhone).withMessage('Telefone inválido'),
    body('email')
      .optional()
      .custom(Validators.isValidEmail).withMessage('Email inválido'),
    body('dataSugerida')
      .notEmpty().withMessage('Data sugerida é obrigatória')
      .isISO8601().toDate().withMessage('Data inválida'),
    body('tiposMateriais')
      .isArray({ min: 1 }).withMessage('Selecione pelo menos um material'),
    ValidationMiddleware.handleValidationErrors
  ],
  (req, res, next) => agendamentoController.create(req, res, next)
);

// Buscar por protocolo
router.get('/protocolo/:protocolo', 
  (req, res, next) => agendamentoController.getByProtocolo(req, res, next)
);

// Rotas protegidas (RF002, RF003, RF004, RF005)
router.use(AuthMiddleware.authenticate);

// Listar agendamentos com filtros
router.get(
  '/',
  [
    query('dataInicio').optional().isISO8601().toDate(),
    query('dataFim').optional().isISO8601().toDate(),
    query('status').optional().isIn(['pendente', 'agendado', 'concluido', 'cancelado']),
    ValidationMiddleware.handleValidationErrors
  ],
  (req, res, next) => agendamentoController.listAll(req, res, next)
);

// Buscar agendamento por ID
router.get('/:id', 
  (req, res, next) => agendamentoController.getById(req, res, next)
);

// Atualizar status do agendamento
router.patch(
  '/:id/status',
  [
    body('status')
      .notEmpty().withMessage('Status é obrigatório')
      .isIn(['pendente', 'agendado', 'concluido', 'cancelado'])
      .withMessage('Status inválido'),
    body('observacoes')
      .if(body('status').isIn(['concluido', 'cancelado']))
      .notEmpty().withMessage('Observações são obrigatórias para status concluído ou cancelado'),
    ValidationMiddleware.handleValidationErrors
  ],
  (req, res, next) => agendamentoController.updateStatus(req, res, next)
);

module.exports = router;