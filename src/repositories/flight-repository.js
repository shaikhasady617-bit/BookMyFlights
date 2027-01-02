
import CrudRepository from "./crud-repository.js";
import db from "../models/index.cjs";
import AppError from "../utils/app-error.js";
import { Op } from "sequelize";
import {StatusCodes} from "http-status-codes";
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
          
            if(dec){
               const response=await db.Flights.decrement('totalSeats',{by:seatsToBook,where:{id:flightId,totalSeats: { [Op.gte]: seatsToBook }}});
               return response;
               if(!response){
                throw new AppError('Flight not found or insufficient seats available', StatusCodes.NOT_FOUND);
               }
            }else{
                const response=await db.Flights.increment('totalSeats',{by:seatsToBook,where:{id:flightId}});
                if(!response){
                    throw new AppError('Flight not found', StatusCodes.NOT_FOUND);
                }
                return response;
            }
        }
    }

            


export default FlightRepository;