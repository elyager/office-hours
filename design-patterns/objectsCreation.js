var newObject = {}; //literal empty object

var newObject2 = Object.create(Object.prototype);

var newObject3 = new Object(); //literal notation is better

//ES5
Object.defineProperty(newObject, "key", {
  value: "more controlled properties",
  writable: true,
  enumerable: true,
  configurable: true
});

// a shorthand
// var defineProp = function ( obj, key, value ){
//   var config = {
//     value: value,
//     writable: true,
//     enumerable: true,
//     configurable: true
//   };
//   Object.defineProperty( obj, key, config );
// };

Object.defineProperties(newObject, {
  "someKey": {
    value: "more controlled properties",
    writable: true,
    enumerable: true,
    configurable: true
  },

  "anotherKey": {
    writable: true,
    enumerable: true,
    configurable: true
  }
});



// Herencia

// Create a race car driver that inherits from the person object
var driver = Object.create( person );

// Set some properties for the driver
defineProp(driver, "topSpeed", "100mph");

// Get an inherited property (1981)
console.log( driver.dateOfBirth );

// Get the property we set (100mph)
console.log( driver.topSpeed );
