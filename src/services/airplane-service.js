
import repositories from '../repositories/index.js';
import AppError from '../utils/app-error.js';
import httpStatusCodes from 'http-status-codes';
const {AirplaneRepository}= repositories;

const airplaneRepository= new AirplaneRepository();
export async function createAirplane(data){

    try{
        const airplane= await airplaneRepository.create(data);
        return airplane;
    }catch(error){
        if(error.name == 'SequelizeValidationError'){

            let explanation= [];
            error.errors.forEach((err)=>{
                explanation.push(err.message);
            })
            throw new AppError(explanation, httpStatusCodes.BAD_REQUEST);
            
        }
         throw new AppError('Invalid data type passed for creating an airplane, Cannot create airplane', httpStatusCodes.BAD_REQUEST);
             

    }
}

export async function getAirplanes(){
    try{
        const airplanes=await airplaneRepository.getAll();
        return airplanes;


    }catch(error){
       
        console.error("getAirplanes error:", error); // <-- see the real DB/code error
        throw new AppError('Cannot fetch airplanes', httpStatusCodes.INTERNAL_SERVER_ERROR);
    }
}


export async function getAirplane(id){
    try{
        const airplanes= await airplaneRepository.get(id);
        return airplanes;
    }catch(error){
        console.error("getAirplanes error:", error);
        throw new AppError('Cannot fetch airplane', httpStatusCodes.INTERNAL_SERVER_ERROR);
    }
}

export async function updateAirplane(id, data){
    try{
        const airplane= await airplaneRepository.update(id, data);
    }catch(error){
        throw new AppError('Cannot update airplane', httpStatusCodes.INTERNAL_SERVER_ERROR);
    }
}

export async function destroyAirplane(id){
    try{
        const airplane=await airplaneRepository.destroy(id);
    }catch(error){
        throw new AppError('Cannot delete airplane', httpStatusCodes.INTERNAL_SERVER_ERROR);
    }
}
