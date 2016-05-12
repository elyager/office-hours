// Patron de creacion, sirve para crear objetos basados en plantillas
// de objetos existentes a traves de la clonacion
// En Javascript no exiten las clases y simplemente se hacen copias de otros
// objetos

// cuando por ejemplo se hereda una función por prototipo no se hace una copia de
// esa función si no que se usa por simple referencia, haciendolo así más eficiente

//El patron de prototypos no incluye la nocion de ninguna inicializacion mas alla
// del enlazar el objeto a un prototipo

var vehicle = {
  getModel: function () {
    console.log( "The model of this vehicle is.." + this.model );
  }
};

var car = Object.create(vehicle, {

  // "id": {
  //   value: 1,
  //   // writable:false, configurable:false by default
  //   enumerable: true
  // },

  "model": {
    value: "Ford",
    // writable: true, // por default las propiedades son readOnly
    enumerable: true
  }

});

console.log(car);
car.model = 'otro modelito'; //cambiar writable
console.log(car.getModel());
if (vehicle.isPrototypeOf(car)) console.log('it is');

console.log('----------------------------------------------------------');
//Sin usar Object.create
var vehiclePrototype = {
  //Simplemente agregamos una funcion de inicializacion
  init: function ( carModel ) {
    this.model = carModel;
  },

  getModel: function () {
    console.log( "The model of this vehicle is... " + this.model);
  }
};

//crear una funcion quen os ayude a construir el objeto car
function initVehicle( model ) {
  //se declara una funcion a la que se le asigna el prototipo
  function F() {}
  F.prototype = vehiclePrototype;
  //se crea una instancia de la funcion
  var f = new F();
  // se llama a la funcion de inicializacion y se regresa el objeto funcion
  f.init( model );
  return f;

}

var anotherCar = initVehicle( "Ford Escort" );
console.log(anotherCar);
console.log(anotherCar.getModel());

if (anotherCar instanceof initVehicle) console.log('it is');
console.log(anotherCar.constructor.name);
if (vehiclePrototype.isPrototypeOf(anotherCar)) console.log('it is');


console.log('----------------------------------------------------------');

var iCreate = (function () {

    function F() {}

    return function ( proto ) {
        F.prototype = proto;
        return new F();
    };
})();

var lastCar = iCreate(vehiclePrototype);
lastCar.init('Ferrari');
console.log(lastCar);
console.log(lastCar.getModel());
