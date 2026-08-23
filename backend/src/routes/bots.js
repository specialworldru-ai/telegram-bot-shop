const express = require('express');
const router = express.Router();
const botsController = require('../controllers/botsController');

// Получить все боты с фильтрами
router.get('/', botsController.getAllBots);

// Получить конкретного бота
router.get('/:slug', botsController.getBotBySlug);

// Создать бота (для админа)
router.post('/', botsController.createBot);

// Обновить бота
router.put('/:id', botsController.updateBot);

// Удалить бота
router.delete('/:id', botsController.deleteBot);

module.exports = router;