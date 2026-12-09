import { StatusCodes } from 'http-status-codes';

import Response from '../utils/common/index.js';
const {error: ErrorResponse, success: SuccessResponse} = Response;
function validateCreateRequest(req, res, next) {
  if (!req.body.modelNumber) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      success: false,
      message: 'Something went wrong while creating airplane',
      data: {},
      error: {
        explanation: 'Model Number not found in the oncoming request in the correct form',
      },
    });
  }

  if (!req.body.capacity) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      success: false,
      message: 'Something went wrong while creating airplane',
      data: {},
      error: {
        explanation: 'Capacity not found in the oncoming request in the correct form',
      },
    });
  }

  next();
}

export { validateCreateRequest };