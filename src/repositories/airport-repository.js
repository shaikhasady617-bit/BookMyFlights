import CrudRepository from "./crud-repository";
import db from "../models/index.cjs";
class AirportRepository extends CrudRepository{
    constructor(){
        super(db.Airport);
    }
}

export default AirportRepository;