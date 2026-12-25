

import{ Router } from 'express';
import controller from '../../controllers/index.js';
import middleware from '../../middleware/index.js';

const router = Router();

router.post('/', middleware.validateCreateRequest, controller.createAirplaneController  );

router.get('/', controller.getAirplanesController);

export default router;