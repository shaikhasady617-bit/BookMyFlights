import {StatusCodes} from 'http-status-codes';
import AppError from '../utils/app-error.js';
import Repository from '../repositories/index.js';

const {CityRepository}= Repository;


const cityRepository= new CityRepository();

export async function createCity(data){
    try{
        const city= await cityRepository.create(data);
        return city;

    }catch(error){

        if(error.name == 'SequelizeUniqueConstraintError'){
            let explanation= [];
            error.errors.forEach((err)=>{
                explanation.push(err.message);
            })
            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }

        if(error.name == 'SequelizeValidationError'){
            let explanation= [];
            error.errors.forEach((err)=>{
                explanation.push(err.message);
            })
            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        throw new AppError('Invalid data type passed for creating a city, Cannot create city', StatusCodes.BAD_REQUEST);
    }
}

export async function getCities(){
    try{
        const cities=await cityRepository.getAll();
        return cities;
    }catch(error){
        throw new AppError('Cannot fetch cities', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

export async function getCity(id){

    try{
        const city=await cityRepository.get(id);
        return city;

    }catch(error){
        if(error.statusCode == StatusCodes.NOT_FOUND){
            throw new AppError('The city you requested is not available', StatusCodes.NOT_FOUND);
        }
        console.error(error);
        throw new AppError('Cannot fetch city', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

export async function updateCity(id, data){
    try{
        const city=await cityRepository.update(id, data);
        return city;
    }catch(error){
        if(error.statusCode == StatusCodes.NOT_FOUND){
            throw new AppError('The city you requested is not available', StatusCodes.NOT_FOUND);
        }
        throw new AppError('Cannot update city', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

export async function deleteCity(id){
    try{
        const city=await cityRepository.destroy(id);
        return city;
    }catch(error){
        if(error.statusCode == StatusCodes.NOT_FOUND){
            throw new AppError('The city you requested is not available', StatusCodes.NOT_FOUND);
        }
        throw new AppError('Cannot delete city', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}


