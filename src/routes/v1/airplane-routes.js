

import{ Router } from 'express';
import controller from '../../controllers/index.js';
const router = Router();

router.post('/', controller.createAirplaneController  );

export default router;