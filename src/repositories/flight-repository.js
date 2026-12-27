
import CrudRepository from "./crud-repository.js";
import db from "../models/index.cjs";

class FlightRepository extends CrudRepository{
    constructor(){
        super(db.Flights);
    }   
}

export default FlightRepository;