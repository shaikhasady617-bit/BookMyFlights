import repositories from "../repositories/index.js";
import AppError from "../utils/app-error.js";
import {Op} from "sequelize";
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


export  async function getAllFlights(query){
 
    try{
    let customFilter= {};
    let sortFilters= [];

    const tripsList=String(query.trips).split(',').map((s) => s.trim()).filter(Boolean);

    const tripConditions=[]

    for(const trip of tripsList){
        const [departureAirportId, arrivalAirportId]= trip.split('-').map((s) => s.trim());
        if(!departureAirportId || !arrivalAirportId){
            throw new AppError('Invalid trip format. Expected format: departureAirportId-arrivalAirportId', StatusCodes.BAD_REQUEST);
        }
        tripConditions.push({departureAirportId, arrivalAirportId});
      
    }
        customFilter[Op.or]= tripConditions;
    if(query.price){
        const [minPrice, maxPrice]= query.price.split('-').map((s) => Number(s.trim()));
        if(!Number.isFinite(minPrice) || !Number.isFinite(maxPrice) || minPrice < 0 || maxPrice < 0 || minPrice > maxPrice){
            throw new AppError('Invalid price format. Expected format: minPrice-maxPrice', StatusCodes.BAD_REQUEST);
        }
        customFilter.price= {[Op.between]: [minPrice, maxPrice || 20000]};
    }
    if(query.travellers){
        const travellers= Number(query.travellers);
        if(!Number.isFinite(travellers) || travellers < 1){
            throw new AppError('Invalid travellers format. Expected a positive integer', StatusCodes.BAD_REQUEST);
        }
        customFilter.totalSeats= {[Op.gte]: travellers};
    }

    if (query.tripDate) {
  const dateStr = String(query.tripDate).trim();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    throw new AppError(
      'Invalid trip date format. Expected format: YYYY-MM-DD',
      StatusCodes.BAD_REQUEST
    );
  }

  const [year, month, day] = dateStr.split('-').map(Number);
  const startOfDay = new Date(Date.UTC(year, month - 1, day));
  const endOfDay = new Date(Date.UTC(year, month - 1, day + 1));

  if (
    Number.isNaN(startOfDay.getTime()) ||
    startOfDay.getUTCFullYear() !== year ||
    startOfDay.getUTCMonth() !== month - 1 ||
    startOfDay.getUTCDate() !== day
  ) {
    throw new AppError(
      'Invalid calendar date in tripDate',
      StatusCodes.BAD_REQUEST
    );
  }

  customFilter.departureTime = {
    [Op.gte]: startOfDay,
    [Op.lt]: endOfDay,
  };
}
    const ALLOWED_SORT_FIELDS = new Set(['price', 'departureTime', 'arrivalTime']);
    if(query.sort){
        const params= query.sort.split(',').map((s) => s.trim()).filter(Boolean);
        for(const param of params){
            const [field,order]=param.split(':').map((s) => s.trim());
            if(!field || !order || !['asc','desc'].includes(order.toLowerCase(),) || !ALLOWED_SORT_FIELDS.has(field)){
                throw new AppError('Invalid sort format. Expected format: field:asc|desc', StatusCodes.BAD_REQUEST);
            }
            sortFilters.push([field, order.toUpperCase()]);
        }

    }

        console.log("customFilter:", customFilter);
        console.log("sortFilters:", sortFilters);
        const flights= await flightRepository.getAllFlights(customFilter, sortFilters);
        return flights;
    }catch(error){
        if(error.statusCode == StatusCodes.NOT_FOUND){
            throw new AppError('The flights you requested are not available', StatusCodes.NOT_FOUND);
        }
        console.error("getAllFlights error:", error);
        throw new AppError('Cannot fetch flights', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

export async function getFlightById(flightId){
    try{
        const flight=await flightRepository.get(flightId);
        return flight;
    }catch(error){
        if(error.statusCode == StatusCodes.NOT_FOUND){
            throw new AppError('The flight you requested is not available', StatusCodes.NOT_FOUND);
        }
        throw new AppError('Cannot fetch flight', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

export async function updateFlight(flightId,data){
    try{
        const flight=await flightRepository.update(flightId,data);
        return flight;
    }catch(error){
        if(error.name == 'SequelizeValidationError'){
            let explanation= [];
            error.errors.forEach((err)=>{
                explanation.push(err.message);
            });
            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        throw new AppError('Cannot update flight', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

export async function updateRemainingSeats(data){
    try{
        const flight=await flightRepository.updateRemainingSeats(data.flightId,data.seatsToBook,data.dec);
        
        return flight;
    }catch(error){
        if(error.statusCode == StatusCodes.NOT_FOUND){
            throw new AppError('The flight you requested is not available or insufficient seats available', StatusCodes.NOT_FOUND);
        }
        console.error("updateRemainingSeats error:", error);
        throw new AppError('Cannot update remaining seats', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}