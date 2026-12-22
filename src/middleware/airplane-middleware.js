import { StatusCodes } from 'http-status-codes';
import AppError from '../utils/app-error.js';
import Response from '../utils/common/index.js';
const {ErrorResponse} = Response;
function validateCreateRequest(req, res, next) {
  if (!req.body.modelNumber) {


    ErrorResponse.message = 'Model Number not found in the oncoming request in the correct form';

    ErrorResponse.error= new AppError(['Model Number not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }

  if (!req.body.capacity) {
    ErrorResponse.message = 'Capacity not found in the oncoming request in the correct form';

    ErrorResponse.error= new AppError(['Capacity not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);

    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }

  next();
}

export { validateCreateRequest };