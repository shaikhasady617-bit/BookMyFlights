
import AirplaneService from '../services/index.js';
import Response from '../utils/common/index.js';
import {StatusCodes} from 'http-status-codes';
const {createAirplane, getAirplanes,getAirplane,updateAirplane,destroyAirplane}= AirplaneService;
const {SuccessResponse,ErrorResponse}= Response;

 async function createAirplaneController(req,res){
    try{
        const airplane= await createAirplane({modelNumber:req.body.modelNumber,
            capacity:req.body.capacity});
            SuccessResponse.message= 'Successfully created an airplane';
            SuccessResponse.data= airplane;
            return res.status(StatusCodes.CREATED).json(SuccessResponse);
    }catch(error){
        
        ErrorResponse.error=error;
       
        return res.status(error.statusCode).json(ErrorResponse);

    }
}

async function getAirplanesController(req,res){
    try{
        const airplanes= await getAirplanes();
        SuccessResponse.message='Successfully fetched airplanes';
        SuccessResponse.data=airplanes;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    }catch(error){
        ErrorResponse.error=error;
        return res.status(error.statusCode).json(ErrorResponse);
    }  
}

async function getAirplaneController(req,res){
    try{
          const airplane = await getAirplane(req.params.id);
        SuccessResponse.message='Successfully fetched airplane';
        SuccessResponse.data=airplane;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    }catch(error){
        ErrorResponse.error=error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}

async function updateAirplaneController(req,res){
    try{
        const airplane = await updateAirplane(req.params.id,{modelNumber:req.body.modelNumber,capacity:req.body.capacity});
        SuccessResponse.message='Successfully updated airplane';
        SuccessResponse.data=airplane;
        return res.status(StatusCodes.OK).json(SuccessResponse);

    }catch(error){
        ErrorResponse.error=error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}

async function destroyAirplaneController(req,res){
    try{
        const airplane= await destroyAirplane(req.params.id);
        SuccessResponse.message='Successfully deleted airplane';
        SuccessResponse.data=airplane;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    }catch(error){
        ErrorResponse.error=error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}

export {createAirplaneController, getAirplanesController, getAirplaneController, updateAirplaneController,destroyAirplaneController};