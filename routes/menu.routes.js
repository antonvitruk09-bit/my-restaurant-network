// routes/menu.routes.js
const express = require('express');
const router = express.Router();
const MenuController = require('../controllers/menu.controller');

// GET all dishes
router.get('/', MenuController.getAllDishes);

// POST new dish
router.post('/', MenuController.addDish);

// PUT update existing dish
router.put('/:id', MenuController.updateDish);

// DELETE remove dish
router.delete('/:id', MenuController.deleteDish);

module.exports = router;