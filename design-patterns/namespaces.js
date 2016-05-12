// n this section, we're going to explore patterns for namespacing in JavaScript.
// Namespaces can be considered a logical grouping of units of code under a unique
// identifier. The identifier can be referenced in many namespaces and each
// identifier can itself contain a hierarchy of its own nested (or sub) namespaces.

// Javascript no tiene namespaces como otros lenguajes pero podemos usar objetos
// y closures.

// The patterns we'll be examining in this section are:

// - Single global variables
// - Prefix namespacing
// - Object literal notation
// - Nested namespacing
// - Immediately-invoked Function Expressions
// - Namespace injection

// #### Single global variables
// El problema es que nadie mas repita la variable global myAPP
var myAPP = (function () {
        var name = 'Single global variable';
        var getName = function (){
            return name;
        };
        return {
            nombre: getName
        };
})();

console.log(myAPP.nombre());

console.log('--------------------------------------------------------------');

// #### Prefix namespacing
//puede llevar a nombres muy largos y que otros no lo usen como estandar
var myAppPre_propertyA = {};
var myAppPre_propertyB = {};
function myAppPre_myMethod(){
  console.log('Prefix');
}

myAppPre_myMethod();

console.log('--------------------------------------------------------------');

// #### Object literal notation
var myObjApplication = {
    getInfo:function(){
    },
    models: {},
    views: {
        pages: {}
    },
    collections: {}
};
myObjApplication.foo = function(){
    return "bar";
};

myObjApplication.utils = {
    toString:function(){
    },
    export: function(){
    }
};
//El beneficio de este patron es que es facil de leer y permite crear una
// estructura de anidación con llave y valor.

//Siempre hay que checar si la variable global que vamos a crear ya existe
var myApplication = {}; //BAD
// The following options *do* check for variable/namespace existence.
// If already defined, we use that instance, otherwise we assign a new
// object literal to myApplication.
//
// Option 1:
  var myApplication = myApplication || {};
// Option 2:
  if( !MyApplication ){ MyApplication = {} };
// opciones 1 y 2 resultan en lo mismo, no hay gran diferencia
// Option 3:
  window.myApplication || ( window.myApplication = {} );
// esta en el caso de que estes en el navegador
// Option 4:
  var myApplication = $.fn.myApplication = function() {};
  // If we were to define a new plugin..
  var myPlugin = $.fn.myPlugin = function() { ... };

  // Then later rather than having to type:
  $.fn.myPlugin.defaults = {};

  // We can do:
  myPlugin.defaults = {};
// Option 5:
var myApplication = myApplication === undefined ? {} : myApplication;

// De la opcion 1 a la 4 es suficiente para la mayoria de los casos

console.log('--------------------------------------------------------------');

// #### Nested namespacing
var myApp = myApp || {};

// perform a similar existence check when defining nested
// children
myApp.routers = myApp.routers || {};
myApp.model = myApp.model || {};
myApp.model.special = myApp.model.special || {};

// nested namespaces can be as complex as required:
// myApp.utilities.charting.html5.plotGraph(/*..*/);
// myApp.modules.financePlanner.getSummary();
// myApp.services.social.facebook.realtimeStream.getLatest();

console.log('--------------------------------------------------------------');

// #### Immediately-invoked Function Expressions IIFE
// an (anonymous) immediately-invoked function expression
(function () { /*...*/ })();

// a named immediately-invoked function expression
(function foobar () { /*..*/ })();

// named self-executing function
function foobar () { foobar(); }

// anonymous self-executing function
var foobar = function () { arguments.callee(); }


var namespace = namespace || {};

// here a namespace object is passed as a function
// parameter, where we assign public methods and
// properties to it
(function( o ){
    o.foo = "foo";
    o.bar = function(){
        return "bar";
    };
})( namespace );

console.log( namespace );

// namespace (our namespace name) and undefined are passed here
// to ensure 1. namespace can be modified locally and isn't
// overwritten outside of our function context
// 2. the value of undefined is guaranteed as being truly
// undefined. This is to avoid issues with undefined being
// mutable pre-ES5.

;(function ( namespace, undefined ) {

    // private properties
    var foo = "foo",
        bar = "bar";

    // public methods and properties
    namespace.foobar = "foobar";

    namespace.say = function ( msg ) {
        speak( msg );
    };

    namespace.sayHello = function () {
        namespace.say( "hello world" );
    };

    // private method
    function speak(msg) {
        console.log( "You said: " + msg );
    };

    // check to evaluate whether "namespace" exists in the
    // global namespace - if not, assign window.namespace an
    // object literal

})( window.namespace = window.namespace || {} );


// we can then test our properties and methods as follows

// public

// Outputs: foobar
console.log( namespace.foobar );

// Outputs: You said: hello world
namespace.sayHello();

// assigning new properties
namespace.foobar2 = "foobar";

// Outputs: foobar
console.log( namespace.foobar2 );





// let's extend the namespace with new functionality
(function( namespace, undefined ){

    // public method
    namespace.sayGoodbye = function () {
        namespace.say( "goodbye" );
    }
})( window.namespace = window.namespace || {});

// Outputs: goodbye
namespace.sayGoodbye();

console.log('--------------------------------------------------------------');
// #### Namespace injection
