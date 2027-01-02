
import CrudRepository from "./crud-repository.js";
import db from "../models/index.cjs";
import AppError from "../utils/app-error.js";
import { Op } from "sequelize";
import Sequelize from "sequelize";
import {StatusCodes} from "http-status-codes";
import addRowLockingMechanism from "./queries.js";
class FlightRepository extends CrudRepository{
    constructor(){
        super(db.Flights);
    }   

    async getAllFlights(filter,sortFilters){

        const flights= await db.Flights.findAll({
            where:filter,
            order: sortFilters,
            include:[
                {
                    model:db.Airplane,
                    attributes:['modelNumber']

                },
                {
                    model:db.Airport,
                    as:'departureAirport',
                    attributes:['code','name','CityId'],
                    include:[
                        {
                            model:db.City,
                            attributes:['name']
                        }
                    ]
                },
                {
                    model:db.Airport,
                    as:'arrivalAirport',
                    attributes:['code','name','CityId'],
                    include:[
                        {
                            model:db.City,
                            attributes:['name']
                        }
                    ]
                }
            ]
        });

        if(flights.length===0){
            throw new AppError('No flights found', StatusCodes.NOT_FOUND);
        }
        return flights;
        }

        async updateRemainingSeats(flightId, seatsToBook,dec=true)
        {
            await db.sequelize.query(addRowLockingMechanism(flightId));
            if(dec){
               const response=await db.Flights.decrement('totalSeats',{by:seatsToBook,where:{id:flightId,totalSeats: { [Op.gte]: seatsToBook }}});
               const tuple=Array.isArray(response) ? response[0] : response;
               const affectedRows= Array.isArray(tuple) ? tuple[1] : tuple;
               if(!affectedRows){
                throw new AppError('Flight not found or insufficient seats available', StatusCodes.NOT_FOUND);
               }
               return response;
            }else{
                const response=await db.Flights.increment('totalSeats',{by:seatsToBook,where:{id:flightId}});
               const tuple=Array.isArray(response) ? response[0] : response;
               const affectedRows= Array.isArray(tuple) ? tuple[1] : tuple;
               if(!affectedRows){
                throw new AppError('Flight not found or insufficient seats available', StatusCodes.NOT_FOUND);
               }
                return response;
            }
        }
    }

            


export default FlightRepository;