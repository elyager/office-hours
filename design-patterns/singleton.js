// En JS el Singleton sirve como un recurso compartido el cual aisla el codigo
// de implementacion y da un punto unico de acceso.

// Con este patron se evita que se creen varias instancias de un mismo objeto
// a traves de una solo punto de acceso que verifica si existe previamente

// Both Singletons and static objects are useful but they shouldn't be overused
 // - the same way in which we shouldn't overuse other patterns.

var mySingleton = (function () {
  var instance;

  function init() {

    function privateMethod(){
        console.log( "I am private" );
    }
    var privateVariable = "Im also private";
    var privateRandomNumber = Math.random();

    return {
      publicMethod: function () {
        console.log( "The public can see me!" );
      },
      publicProperty: "I am also public",

      getRandomNumber: function() {
        return privateRandomNumber;
      }
    };
  }

  return {
    getInstance: function () {

      if ( !instance ) {
        instance = init();
      }
      return instance;
    }
  };
})();


var random = mySingleton.getInstance().getRandomNumber();
console.log(random);
