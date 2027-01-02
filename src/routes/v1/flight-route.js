import express from "express";
import controller from "../../controllers/index.js";
import middleware from "../../middleware/index.js";

const router = express.Router();
const { FlightControllers } = controller;

router.post('/', middleware.validateFlightCreateRequest, FlightControllers.createFlightController);
router.get('/', FlightControllers.getAllFlightsController);
router.get('/:id', FlightControllers.getFlightByIdController);
router.put('/:id', FlightControllers.updateFlightController);
router.patch("/:id/seats", middleware.validateFlightSeatUpdateRequest, FlightControllers.updateRemainingSeatsController);

export default router;