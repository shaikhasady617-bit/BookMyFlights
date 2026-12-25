import config from '../config/index.js';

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
            return result;

    }

    async get(id){
     
            const result= await this.model.findByPk({where:{id}});
            return result;

        
        
    }

    async getAll(){
        
       
            const result= await this.model.findAll();
            return result;

      
    }

    async update(id, data){
      
            const result= await this.model.update(data, {where:{id}});
            return result;

        
    }
}

export default CrudRepository;  