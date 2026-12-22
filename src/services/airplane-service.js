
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


