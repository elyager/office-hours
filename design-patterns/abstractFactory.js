//Encapsula un grupo de factories que tengan una meta en comun y separa los
// detalles de la implementacion en un set de objetos
function Vehicle() {}


function Car( options ) {

  // some defaults
  this.doors = options.doors || 4;
  this.state = options.state || "brand new";
  this.color = options.color || "silver";
}
Car.prototype.drive = 'Drive';
Car.prototype.breakDown = 'BreakDown';

// A constructor for defining new trucks
function Truck( options){

  this.state = options.state || "used";
  this.wheelSize = options.wheelSize || "large";
  this.color = options.color || "blue";
}

//Usamos una IIFE
var abstractVehicleFactory = (function () {

  // Storage for our vehicle types
  var types = {};

  return {
      getVehicle: function ( type, customizations ) {
          var Vehicle = types[type];

          return (Vehicle ? new Vehicle(customizations) : null);
      },

      registerVehicle: function ( type, Vehicle ) {
          var proto = Vehicle.prototype;

          // only register classes that fulfill the vehicle contract
          if ( proto.drive && proto.breakDown ) {
              types[type] = Vehicle;
          }

          return abstractVehicleFactory;
      },

      getTypes: function () {
        return types;
      }
};
})();


// Usage:

abstractVehicleFactory.registerVehicle( "car", Car );
// abstractVehicleFactory.registerVehicle( "car", Car ).getVehicle('car', );
abstractVehicleFactory.registerVehicle( "truck", Truck );

// Instantiate a new car based on the abstract vehicle type
var car = abstractVehicleFactory.getVehicle( "car", {
            color: "lime green",
            state: "like new" } );

// Instantiate a new truck in a similar manner
var truck = abstractVehicleFactory.getVehicle( "truck", {
            wheelSize: "medium",
            color: "neon yellow" } );

console.log(abstractVehicleFactory.getTypes());
console.log(car);
console.log(truck);
