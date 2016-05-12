// Factory es un patron de creación que se diferencia de los demas ya que no
// necesitamos de un constructor, el factory lo que te da es una interfaz general
// para crear objetos en la cual nosotros definimos el tipo

//Ejemplos del patron factory se pueden encontrar en librerias de UI como ExtJS

// Types.js - Constructors used behind the scenes

// A constructor for defining new cars
function Car( options ) {

  // some defaults
  this.doors = options.doors || 4;
  this.state = options.state || "brand new";
  this.color = options.color || "silver";

}

// A constructor for defining new trucks
function Truck( options){

  this.state = options.state || "used";
  this.wheelSize = options.wheelSize || "large";
  this.color = options.color || "blue";
}


// FactoryExample.js

// Define a skeleton vehicle factory
function VehicleFactory() {}

// Define the prototypes and utilities for this factory

// Our default vehicleClass is Car
VehicleFactory.prototype.vehicleClass = Car;

// Our Factory method for creating new Vehicle instances
VehicleFactory.prototype.createVehicle = function ( options ) {

  switch(options.vehicleType){
    case "car":
      this.vehicleClass = Car;
      break;
    case "truck":
      this.vehicleClass = Truck;
      break;
    //defaults to VehicleFactory.prototype.vehicleClass (Car)
  }

  return new this.vehicleClass( options );

};

// Create an instance of our factory that makes cars
var carFactory = new VehicleFactory();
var car = carFactory.createVehicle( {
            vehicleType: "car",
            color: "yellow",
            doors: 6 } );

// Test to confirm our car was created using the vehicleClass/prototype Car

// Outputs: true
console.log( car instanceof Car );

// Outputs: Car object of color "yellow", doors: 6 in a "brand new" state
console.log( car );

//Al no encontrar el tipo otro crea un Car
var otro = carFactory.createVehicle( {
  vehicleType: 'otro'
});

console.log(otro);

var truck = carFactory.createVehicle( {
  vehicleType: 'truck',
  state: 'New'
});

console.log( truck instanceof Truck );
console.log(truck);

//Se puede crear una subclase para generar solo trucks
function TruckFactory () {}
TruckFactory.prototype = new VehicleFactory();
TruckFactory.prototype.vehicleClass = Truck;

var truckFactory = new TruckFactory();
//Aqui ya no tienes que pasar el tipo
var myBigTruck = truckFactory.createVehicle( {
                    state: "omg..so bad.",
                    color: "pink",
                    wheelSize: "so big" } );

// Confirms that myBigTruck was created with the prototype Truck
// Outputs: true
console.log( myBigTruck instanceof Truck );

// Outputs: Truck object with the color "pink", wheelSize "so big"
// and state "omg. so bad"
console.log( myBigTruck );

//SEE ABSTRACT FACTORY
console.log('----------------------------------------------------------');
//Mi Fabrica de Guerreros
function WarriorFactory(){} // Mi Fabrica

function Human(options) {
  this.name = options.name || 'pinche humano';
}

function Saijan(options) {
  this.name = options.name || 'chango';
  this.level = options.level || 'alto';
  this.attack = options.attack || 'onda de energía';
}

function Nameku(options) {
  this.name = options.name || 'picoro';
  this.level = options.level || 'medio';
  this.attack = options.attack || 'escupir cosas';
}
console.log(WarriorFactory);
WarriorFactory.prototype.warriorClass = Human;


WarriorFactory.prototype.createWarrior = function (options) {
  switch(options.warriorType){
    case "human":
      this.warriorClass = Human;
      break;
    case "saijan":
      this.warriorClass = Saijan;
      break;
    case "nameku":
      this.warriorClass = Nameku;
      break;
  }
  //con esto puedo agregar una funcion al prototipo de la clase
  // pero no estoy seguro si es la forma correcta
  this.warriorClass.prototype.sayName = function () {
    console.log(this.name);
  };

  return new this.warriorClass( options );
};

var factory = new WarriorFactory();
var picolo = factory.createWarrior({warriorType: 'nameku', attack:'bien vergas'});
console.log(picolo);

var yamcha = factory.createWarrior({warriorType: 'human', name:'yamcha'});
console.log(yamcha);

console.log(picolo.isPrototypeOf(WarriorFactory));
console.log(Object.getPrototypeOf(picolo));
console.log(picolo instanceof Nameku);

picolo.sayName();
yamcha.sayName();
