import config from '../config/index.js';

const {logger}= config;

class CrudRepository{
    constructor(model){
        this.model=model;
    }

    async create(data){
        try{
            console.log('MODEL:', this.model);
    console.log('DATA:', data);
            const result= await this.model.create(data);
            return result;

        }
        catch(error){
             console.log('FULL ERROR:', error);
            logger.error('Error creating record:' + error.message);
            throw error;
        }
    }

    async destroy(id){
        try{
            const result= await this.model.destroy({where:{id}});
            return result;

        }
        catch(error){
            logger.error('Error destroying record:', error.message);
            throw error;
        }
    }

    async destroy(id){
        try{
            const result= await this.model.destroy({where:{id}});
            return result;

        }
        catch(error){
            logger.error('Error destroying record:', error.message);
            throw error;
        }
    }

    async get(id){
        try{
            const result= await this.model.findByPk({where:{id}});
            return result;

        }
        catch(error){
            logger.error('Error getting record:', error.message);
            throw error;
        }
    }

    async getAll(){
        try{
            const result= await this.model.findAll();
            return result;

        }
        catch(error){
            logger.error('Error getting all records:', error.message);
            throw error;
        }
    }

    async update(id, data){
        try{
            const result= await this.model.update(data, {where:{id}});
            return result;

        }
        catch(error){
            logger.error('Error updating record:', error.message);
            throw error;
        }
    }
}

export default CrudRepository;  