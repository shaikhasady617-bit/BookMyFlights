
import infoController from "./info-controller.js"
import {createAirplaneController,getAirplanesController,getAirplaneController,updateAirplaneController,destroyAirplaneController} from "./airplane-controller.js"

import * as CityControllers from "./city-controller.js"
import * as AirportControllers from "./airport-controller.js"
import * as FlightControllers from "./flight-controller.js"


export default {
      infoController,
      createAirplaneController,
      getAirplanesController,
      getAirplaneController,
      updateAirplaneController,
      destroyAirplaneController,

      //city controllers
      CityControllers,

      //airport controllers
      AirportControllers,

      //flight controllers
      FlightControllers

};
