import repositories from "../repositories/index.js";
import AppError from "../utils/app-error.js";
import { StatusCodes } from "http-status-codes";
const {AirportRepository} = repositories;

const airportRepository = new AirportRepository();

export async function createAirport(data){
    try{
        const airport = await airportRepository.create(data);
        return airport;
    }catch(error){
        if(error.name == 'SequelizeValidationError'){
            let explanation = [];
            error.errors.forEach((err)=>{
                explanation.push(err.message);
            })
            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        throw new AppError('Invalid data type passed for creating an airport, Cannot create airport', StatusCodes.BAD_REQUEST);
    }
}

export async function getAirports(){
    try{
        const airports=await airportRepository.getAll();
        return airports;
    }catch(error){
        console.error("getAirports error:", error); // <-- see the real DB/code error
        throw new AppError('Cannot fetch airports', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

export async function getAirport(id){
    try{
        const airport = await airportRepository.get(id);
        return airport;

    }catch(error){
        if(error.statusCode == StatusCodes.NOT_FOUND){
            throw new AppError('The airport you requested is not available', StatusCodes.NOT_FOUND);
        }
        throw new AppError('Cannot fetch airport', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

export async function updateAirport(id, data){
    try{
        const airport = await airportRepository.update(id, data);
        return airport;
    }catch(error){
        if(error.statusCode == StatusCodes.NOT_FOUND){
            throw new AppError('The airport you requested is not available', StatusCodes.NOT_FOUND);
        }   
        throw new AppError('Cannot update airport', StatusCodes.INTERNAL_SERVER_ERROR);

    }
}

export async function deleteAirport(id){
    try{
        const airport = await airportRepository.destroy(id);
        return airport;

    }catch(error){
        if(error.statusCode == StatusCodes.NOT_FOUND){
            throw new AppError('The airport you requested is not available', StatusCodes.NOT_FOUND);
        }   

        throw new AppError('Cannot delete airport', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}