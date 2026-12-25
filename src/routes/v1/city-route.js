import express from 'express';
import middleware from '../../middleware/index.js';
import controller from '../../controllers/index.js';

const {CityControllers} = controller;


const router = express.Router();

router.post('/',middleware.validateCityCreateRequest,CityControllers.createCityController);

router.get('/',CityControllers.getCitiesController);

router.get('/:id',CityControllers.getCityController);

router.put('/:id',CityControllers.updateCityController);

router.delete('/:id',CityControllers.deleteCityController);

export default router;