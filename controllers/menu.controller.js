// controllers/menu.controller.js
const Dish = require('../models/dish.model');

exports.getAllDishes = async (req, res) => {
  try {
    const dishes = await Dish.find();
    res.json(dishes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addDish = async (req, res) => {
  try {
    const newDish = new Dish(req.body);
    const savedDish = await newDish.save();
    res.json(savedDish);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Остальные методы (update, delete) аналогичны