import crudRepository from "./crud-repository.js";
import db from "../models/index.cjs";


export default class CityRepository extends crudRepository{
    constructor(){
        super(db.City);
    }
}
