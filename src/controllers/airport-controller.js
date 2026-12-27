import Response from "../utils/common/index.js";
import Services from "../services/index.js";
import { StatusCodes } from "http-status-codes";

const { SuccessResponse, ErrorResponse } = Response;
const { createAirport, getAirports, getAirport, updateAirport, deleteAirport } = Services;

async function createAirportController(req, res) {
    try{
        const airport = await createAirport({
            name: req.body.name,
            code: req.body.code,
            address: req.body.address,
            CityId: req.body.CityId
        });
        SuccessResponse.message = 'Successfully created an airport';
        SuccessResponse.data = airport;
        return res.status(StatusCodes.CREATED).json(SuccessResponse);
    }catch(error){
        ErrorResponse.error = error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}

async function getAirportsController(req, res) {
    try{
        const airports = await getAirports();
        SuccessResponse.message = 'Successfully fetched airports';
        SuccessResponse.data = airports;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    }catch(error){
        ErrorResponse.error = error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}

async function getAirportController(req, res) {
    try{
        const airport=await getAirport(req.params.id);
        SuccessResponse.message='Successfully fetched airport';
        SuccessResponse.data=airport;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    }catch(error){
        ErrorResponse.error=error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}

async function updateAirportController(req, res) {
    try{
        const airport=await updateAirport(req.params.id,{
            name:req.body.name,
            code:req.body.code,
            address:req.body.address,
            cityId:req.body.cityId
        });
        SuccessResponse.message='Successfully updated airport';
        SuccessResponse.data=airport;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    }catch(error){
        ErrorResponse.error=error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}

async function deleteAirportController(req, res) {
    try{
        const airport=await deleteAirport(req.params.id);
        SuccessResponse.message='Successfully deleted airport';
        SuccessResponse.data=airport;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    }catch(error){
        ErrorResponse.error=error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}

export { createAirportController, getAirportsController, getAirportController, updateAirportController, deleteAirportController };