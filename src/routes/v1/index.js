
import express from "express";
import infoContModule from "../../controllers/index.js";
import airPlaneRouter from "./airplane-routes.js";
const router = express.Router();

router.use("/airplane", airPlaneRouter);
router.get("/info", infoContModule.infoController);


export default router;