
import AirplaneService from '../services/index.js';
import {StatusCodes} from 'http-status-codes';
const {createAirplane}= AirplaneService;

 async function createAirplaneController(req,res){
    try{
        const airplane= await createAirplane({modelNumber:req.body.modelNumber,
            capacity:req.body.capacity});
            return res.status(StatusCodes.CREATED).json({
                data: airplane,
                success: true,
                message: "Successfully created an airplane",
                err:{}
            })
    }catch(error){
       
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            
            data:{},
            success: false,
            message: "Not able to create an airplane",
            err:error
        });

    }
}


export {createAirplaneController};