import config from '../config/index.js';
import AppError from '../utils/app-error.js';
import {StatusCodes} from 'http-status-codes';
const {logger}= config;

class CrudRepository{
    constructor(model){
        this.model=model;
    }

    async create(data){
          const result= await this.model.create(data);
            return result;
        
    }

    async destroy(id){
      
            const result= await this.model.destroy({where:{id}});
             if(!result){
                logger.error('Invalid ID passed for the destroy operation');
                throw new AppError('the airplane you requested is not available', StatusCodes.NOT_FOUND);
            }
            return result;

    }

    async get(id){
     
            const result= await this.model.findByPk(id);
            
        if(!result){
                logger.error('Invalid ID passed for the get operation');
                throw new AppError('The airplane you requested is not available', StatusCodes.NOT_FOUND);
            }
            return result;

        
        
    }

    async getAll(){

       
            const result= await this.model.findAll();
            return result;

      
    }

    async update(id, data){
      
            const result= await this.model.update(data, {where:{id}});
                
        if(!result){
                logger.error('Invalid ID passed for the update operation');
                throw new AppError('The airplane you requested is not available', StatusCodes.NOT_FOUND);
            }
            
            return result;

        
    }
}

export default CrudRepository;  