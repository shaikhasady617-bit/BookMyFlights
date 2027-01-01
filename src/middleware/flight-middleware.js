import Response from '../utils/common/index.js';
import { StatusCodes } from 'http-status-codes';
import AppError from '../utils/app-error.js';

const {ErrorResponse} = Response;

function validateFlightCreateRequest(req, res, next) {
    const departureTime = new Date(req.body.departureTime);
    const arrivalTime = new Date(req.body.arrivalTime);
    if(Number.isNaN(departureTime.getTime()) || Number.isNaN(arrivalTime.getTime())){
        ErrorResponse.message = 'Invalid date format for departureTime or arrivalTime';
        ErrorResponse.error= new AppError(['Invalid date format for departureTime or arrivalTime'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    if(departureTime.getTime() >= arrivalTime.getTime()){
        ErrorResponse.message = 'Departure time must be before arrival time';
        ErrorResponse.error= new AppError(['Departure time must be before arrival time'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    if (!req.body.flightNumber) {
        ErrorResponse.message = 'Flight Number not found in the oncoming request in the correct form';
        ErrorResponse.error= new AppError(['Flight Number not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    if( !req.body.name) {
        ErrorResponse.message = 'Flight Name not found in the oncoming request in the correct form';
        ErrorResponse.error= new AppError(['Flight Name not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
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

function validateFlightSeatUpdateRequest(req, res, next) {
    if(!req.body.flightId){
        ErrorResponse.message = 'Flight ID not found in the oncoming request in the correct form';
        ErrorResponse.error= new AppError(['Flight ID not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }
    if(!req.body.seatsToBook){
        ErrorResponse.message = 'Seats to Book not found in the oncoming request in the correct form';
        ErrorResponse.error= new AppError(['Seats to Book not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }
    if(!req.body.dec){
        ErrorResponse.message = 'Decrement flag not found in the oncoming request in the correct form';
        ErrorResponse.error= new AppError(['Decrement flag not found in the oncoming request in the correct form'], StatusCodes.BAD_REQUEST);
        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }
    next();
}

export default {
    validateFlightCreateRequest,
    validateFlightSeatUpdateRequest
};