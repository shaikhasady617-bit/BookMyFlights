import AppError from "../utils/app-error.js";
import { StatusCodes } from "http-status-codes";
import Response from "../utils/common/index.js";

const { ErrorResponse } = Response;

function validateAirportCreateRequest(req, res, next) {
    if (!req.body.name|| !req.body.code|| !req.body.address|| !req.body.CityId) {
        ErrorResponse.message = 'Name, Code, Address or CityId not found in the oncoming request in the correct form';
        ErrorResponse.error = new AppError(['Name, Code, Address or CityId not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }
    next();
}

export default validateAirportCreateRequest;
