
import {createAirplane,getAirplanes,getAirplane,updateAirplane,destroyAirplane} from './airplane-service.js';
import {createCity,getCities,getCity,updateCity,deleteCity} from './city-service.js';
import {createAirport,getAirports,getAirport,updateAirport,deleteAirport} from './airport-service.js';
import {createFlight,getAllFlights,getFlightById,updateFlight,updateRemainingSeats} from './flight-service.js';
export default {
    //airplane export starts from here
    createAirplane,
    getAirplanes,
    getAirplane,
    updateAirplane,
    destroyAirplane,

    //city export starts from here
    createCity,
    getCities,
    getCity,
    updateCity,
    deleteCity,

    //airport export starts from here
    createAirport,
    getAirports,
    getAirport,
    updateAirport,
    deleteAirport,

    //flight export starts from here
    createFlight,
    getAllFlights,
    getFlightById,
    updateFlight,
    updateRemainingSeats
}   