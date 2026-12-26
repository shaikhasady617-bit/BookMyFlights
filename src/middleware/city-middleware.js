import {StatusCodes} from 'http-status-codes';
import AppError from '../utils/app-error.js';
import Response from '../utils/common/index.js';
const {ErrorResponse}= Response;

function validateCityCreateRequest(req,res,next){
    if(!req.body ||!req.body.name){
        ErrorResponse.message= 'Name not found in the oncoming request in the correct form';
        ErrorResponse.error= new AppError(['Name not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }
    next();
}

export default validateCityCreateRequest;

