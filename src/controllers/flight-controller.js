import Response from "../utils/common/index.js";
import Services from "../services/index.js";
import { StatusCodes } from "http-status-codes";

const { SuccessResponse, ErrorResponse } = Response;

const {createFlight,getAllFlights } = Services;

async function createFlightController(req, res) {
    try{
        const flight= await createFlight({
            flightNumber: req.body.flightNumber,
            airplaneId: req.body.airplaneId,
            name: req.body.name,
            departureAirportId: req.body.departureAirportId,
            arrivalAirportId: req.body.arrivalAirportId,
            arrivalTime: req.body.arrivalTime,
            boardingGate: req.body.boardingGate,
            departureTime: req.body.departureTime,
            price: req.body.price,
            totalSeats: req.body.totalSeats
        });
        SuccessResponse.message = 'Flight created successfully';
        SuccessResponse.data = flight;
        return res.status(StatusCodes.CREATED).json(SuccessResponse);
    }catch(error){
        ErrorResponse.error = error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
        
    }

async function getAllFlightsController(req, res) {
    try{
        const flights= await getAllFlights(req.query);
        SuccessResponse.message = 'Flights fetched successfully';
        SuccessResponse.data = flights;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    }catch(error){
        ErrorResponse.error = error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}

export { createFlightController, getAllFlightsController };