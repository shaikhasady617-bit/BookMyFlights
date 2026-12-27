import repositories from "../repositories/index.js";
import AppError from "../utils/app-error.js";

import { StatusCodes } from "http-status-codes";
const {FlightRepository}= repositories;

const flightRepository= new FlightRepository();

export async function createFlight(data){
    try{
        const flight= await flightRepository.create(data);
        return flight;
    }catch(error){
        if(error.name == 'SequelizeValidationError'){
            let explanation= [];
            error.errors.forEach((err)=>{
                explanation.push(err.message);
            });
            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        console.error("createFlight error:", error);
        throw new AppError('Invalid data type passed for creating a flight, Cannot create flight', StatusCodes.BAD_REQUEST);
    }   

}

