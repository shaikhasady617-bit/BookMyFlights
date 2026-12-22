import { StatusCodes } from 'http-status-codes';

import Response from '../utils/common/index.js';
const {ErrorResponse} = Response;
function validateCreateRequest(req, res, next) {
  if (!req.body.modelNumber) {


    ErrorResponse.message = 'Model Number not found in the oncoming request in the correct form';
    ErrorResponse.error={explanation:'Model Number not found in the oncoming request in the correct form'};
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }

  if (!req.body.capacity) {
    ErrorResponse.message = 'Capacity not found in the oncoming request in the correct form';
    ErrorResponse.error={explanation:'Capacity not found in the oncoming request in the correct form'};
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }

  next();
}

export { validateCreateRequest };