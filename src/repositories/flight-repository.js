
import CrudRepository from "./crud-repository.js";
import db from "../models/index.cjs";
import AppError from "../utils/app-error.js";
import {StatusCodes} from "http-status-codes";
class FlightRepository extends CrudRepository{
    constructor(){
        super(db.Flights);
    }   

    async getAllFlights(filter,sortFilters){
        const flights= await db.Flights.findAll({
            where:filter,
            order: sortFilters
        });

        if(flights.length===0){
            throw new AppError('No flights found', StatusCodes.NOT_FOUND);
        }
        return flights;
        }
}

export default FlightRepository;