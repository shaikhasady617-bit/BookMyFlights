
import AirplaneService from '../services/index.js';
import Response from '../utils/common/index.js';
import {StatusCodes} from 'http-status-codes';


const {createAirplane}= AirplaneService;
const {SuccessResponse,ErrorResponse}= Response;

 async function createAirplaneController(req,res){
    try{
        const airplane= await createAirplane({modelNumber:req.body.modelNumber,
            capacity:req.body.capacity});
            SuccessResponse.message= 'Successfully created an airplane';
            SuccessResponse.data= airplane;
            return res.status(StatusCodes.CREATED).json(SuccessResponse);
    }catch(error){
        ErrorResponse.message= 'Not able to create an airplane';
        ErrorResponse.error={explanation:'Not able to create an airplane'};
       
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);

    }
}


export {createAirplaneController};