
import express from "express";
import infoContModule from "../../controllers/index.js";
import airPlaneRouter from "./airplane-routes.js";
import cityRouter from "./city-route.js";
import airportRouter from "./airport-route.js";
import flightRouter from "./flight-route.js";
const router = express.Router();

router.use("/airplane", airPlaneRouter);
router.use("/city", cityRouter);
router.use("/airport", airportRouter);
router.use("/flight", flightRouter);
router.get("/info", infoContModule.infoController);


export default router;