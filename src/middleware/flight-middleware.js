import Response from '../utils/common/index.js';
import { StatusCodes } from 'http-status-codes';
import AppError from '../utils/app-error.js';

const {ErrorResponse} = Response;

function validateFlightCreateRequest(req, res, next) {
    if (!req.body.flightNumber) {
        ErrorResponse.message = 'Flight Number not found in the oncoming request in the correct form';
        ErrorResponse.error= new AppError(['Flight Number not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    if (!req.body.airplaneId) {
        ErrorResponse.message = 'Airplane ID not found in the oncoming request in the correct form';
        ErrorResponse.error= new AppError(['Airplane ID not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    if (!req.body.departureAirportId) {
        ErrorResponse.message = 'Departure Airport ID not found in the oncoming request in the correct form';
        ErrorResponse.error= new AppError(['Departure Airport ID not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    if (!req.body.arrivalAirportId) {
        ErrorResponse.message = 'Arrival Airport ID not found in the oncoming request in the correct form';
        ErrorResponse.error= new AppError(['Arrival Airport ID not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    if (!req.body.arrivalTime) {
        ErrorResponse.message = 'Arrival Time not found in the oncoming request in the correct form';
        ErrorResponse.error= new AppError(['Arrival Time not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    if (!req.body.departureTime) {
        ErrorResponse.message = 'Departure Time not found in the oncoming request in the correct form';
        ErrorResponse.error= new AppError(['Departure Time not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    if (!req.body.boardingGate) {
        ErrorResponse.message = 'Boarding Gate not found in the oncoming request in the correct form';
        ErrorResponse.error= new AppError(['Boarding Gate not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    if (!req.body.price) {
        ErrorResponse.message = 'Price not found in the oncoming request in the correct form';
        ErrorResponse.error= new AppError(['Price not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    if (!req.body.totalSeats) {
        ErrorResponse.message = 'Total Seats not found in the oncoming request in the correct form';
        ErrorResponse.error= new AppError(['Total Seats not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }
    next();
}

export default validateFlightCreateRequest;