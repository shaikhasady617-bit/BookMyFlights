import Response from "../utils/common/index.js";
import Services from "../services/index.js";
import { StatusCodes } from "http-status-codes";

const { SuccessResponse, ErrorResponse } = Response;

const {createFlight,getAllFlights,getFlightById,updateFlight ,updateRemainingSeats} = Services;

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


async function getFlightByIdController(req, res) {
    try{

        const flight=await getFlightById(req.params.id);
        SuccessResponse.message= 'Flight fetched successfully';
        SuccessResponse.data= flight;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    }catch(error){
        ErrorResponse.error= error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}

async function updateFlightController(req, res) {
    try{
        const flight=await updateFlight(req.params.id, {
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
        SuccessResponse.message= 'Flight updated successfully';
        SuccessResponse.data= flight;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    }catch(error){
        ErrorResponse.error= error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}
async function updateRemainingSeatsController(req, res) {
    try{
        const flight=await updateRemainingSeats( {
            flightId: req.params.id,
            seatsToBook: req.body.seatsToBook,
            dec: req.body.dec
        });
        SuccessResponse.message= 'Remaining seats updated successfully';
        SuccessResponse.data= flight;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    }catch(error){
        console.log('ERR:', error?.name, error?.message, error?.statusCode);

        ErrorResponse.error= error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}
export { createFlightController, getAllFlightsController, getFlightByIdController, updateFlightController, updateRemainingSeatsController };