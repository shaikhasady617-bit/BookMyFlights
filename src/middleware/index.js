import {validateCreateRequest} from './airplane-middleware.js';
import validateCityCreateRequest from './city-middleware.js';
import validateAirportCreateRequest from './airport-middleware.js';
import  FlightMiddleware from './flight-middleware.js';
export default {
    validateCreateRequest,
    validateCityCreateRequest,
    validateAirportCreateRequest,
    validateFlightCreateRequest: FlightMiddleware.validateFlightCreateRequest,
    validateFlightSeatUpdateRequest: FlightMiddleware.validateFlightSeatUpdateRequest,
};