import express from "express";
import middleware from "../../middleware/index.js";
import controller from "../../controllers/index.js";

const router = express.Router();
const {AirportControllers} = controller;

router.post('/',middleware.validateAirportCreateRequest,AirportControllers.createAirportController);
router.get('/',AirportControllers.getAirportsController);
router.get('/:id',AirportControllers.getAirportController);
router.put('/:id',AirportControllers.updateAirportController);
router.delete('/:id',AirportControllers.deleteAirportController);

export default router;
