

import{ Router } from 'express';
import controller from '../../controllers/index.js';
import middleware from '../../middleware/index.js';

const router = Router();

router.post('/', middleware.validateCreateRequest, controller.createAirplaneController  );
router.get('/', controller.getAirplanesController);
router.get('/:id', controller.getAirplaneController);
router.put('/:id', controller.updateAirplaneController);
router.delete('/:id', controller.destroyAirplaneController);

export default router;