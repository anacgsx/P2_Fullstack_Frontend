const express = require('express');
const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const createResourceRouter = require('./resource.routes');
const createCrudController = require('../controllers/crudFactory.controller');
const Car = require('../models/vehicleCar.model');
const Motorcycle = require('../models/motorcycle.model');
const ClothingBrand = require('../models/clothingBrand.model');
const { carSchema, motorcycleSchema, clothingBrandSchema } = require('../utils/schemas');

const router = express.Router();

router.get('/health', (req, res) => res.json({ status: 'ok', message: 'API P2 Fullstack online.' }));
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/cars', createResourceRouter(carSchema, createCrudController(Car, 'Carro')));
router.use('/motorcycles', createResourceRouter(motorcycleSchema, createCrudController(Motorcycle, 'Moto')));
router.use('/clothing-brands', createResourceRouter(clothingBrandSchema, createCrudController(ClothingBrand, 'Marca de roupa')));

module.exports = router;
