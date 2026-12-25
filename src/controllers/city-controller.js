import AppError from "../utils/app-error.js";
import { StatusCodes } from "http-status-codes";
import Services from "../services/index.js";
import Response from "../utils/common/index.js";
const { createCity, getCities, getCity, updateCity, deleteCity } = Services;

const { SuccessResponse, ErrorResponse } = Response;

async function createCityController(req, res) {
    try{
        const city = await createCity({name:req.body.name});
        SuccessResponse.message = 'Successfully created a city';
        SuccessResponse.data = city;
        return res.status(StatusCodes.CREATED).json(SuccessResponse);
    }catch(error){
        ErrorResponse.error = error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}

async function getCitiesController(req, res) {
    try{
        const cities = await getCities();
        SuccessResponse.message = 'Successfully fetched cities';
        SuccessResponse.data = cities;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    }catch(error){
        ErrorResponse.error = error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}

async function getCityController(req, res) {
    try{
        const city = await getCity(req.params.id);
        SuccessResponse.message = 'Successfully fetched city';
        SuccessResponse.data = city;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    }catch(error){
        ErrorResponse.error = error;    
    return res.status(error.statusCode).json(ErrorResponse);
    }
}

async function updateCityController(req, res) {
    try{
        const city=await updateCity(req.params.id,{name:req.body.name});
        SuccessResponse.message='Successfully updated city';
        SuccessResponse.data=city;
        return res.status(StatusCodes.OK).json(SuccessResponse);

    }catch(error){
        ErrorResponse.error=error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}

async function deleteCityController(req, res) {
    try{
        const city=await deleteCity(req.params.id);
        SuccessResponse.message='Successfully deleted city';
        SuccessResponse.data=city;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    }catch(error){
        ErrorResponse.error=error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}

export { createCityController, getCitiesController, getCityController, updateCityController, deleteCityController };

