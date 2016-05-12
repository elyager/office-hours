// Los modulos nos sirven para mantener un projecto limpio y
// organizado

// En JavaScript hay varias formas de implementar modulosThe Module pattern
// Object literal notation
// AMD modules
// CommonJS modules
// ECMAScript Harmony modules

//Una de sus mas grandes ventajas es la encapsulamiento real  con miembros privados y publicos

// Modulo Object literal (not very useful)
// encapsula pero no se pueden tener propiedades privadas
var myModule = {
  moduleProp: "someValue",
  config: {
    language: "en",
    strict: true
  },

  someFunction: function () {
    console.log('function running');
  }
};

console.log('-------------------------------------------------------------');

// El patron de modelo aun usa object literals pero solo como valor de
// retorno de una funcion, este patron se parec emucho a IIFE pero regresa
// un objeto en lugar de una función

var testModule = (function () {

  var counter = 0;

  return {

    incrementCounter: function () {
      return counter++;
    },

    resetCounter: function () {
      console.log( "counter value prior to reset: " + counter );
      counter = 0;
    }
  };

})();

testModule.incrementCounter();
testModule.incrementCounter();

//no se pueden modificar propiedades directamente
console.log(testModule);
testModule.counter = 13;
console.log(testModule);

testModule.resetCounter();

console.log('-------------------------------------------------------------');

//variables privadas y publicas

var myNamespace = (function () {

  var myPrivateVar, myPrivateMethod;

  myPrivateVar = 0;

  myPrivateMethod = function( foo ) {
      console.log( foo );
  };

  return {

    // A public variable
    myPublicVar: "foo",
    // Esta funcion se puede sobreescribir (IMPORTANTE)
    myPublicFunction: function( bar ) {
       myPrivateVar++;
       myPrivateMethod( bar );
    }
  };

})();

console.log(myNamespace.myPublicVar);
console.log(myNamespace.myPrivateVar); //undefined
console.log(myNamespace.myPublicFunction('HEYY'));

//sobreescribir funcion
myNamespace.myPublicFunction = function(bar) {
  console.log('now does something very different ' + bar);
};

console.log(myNamespace.myPublicFunction('HEYY'));

console.log('-------------------------------------------------------------');

var basketModule = (function () {

  // privates

  var basket = [];

  function doSomethingPrivate() {
    console.log('Hey!! this was suppose to be private...');
  }

  function doSomethingElsePrivate() {
    //...
  }

  // Return an object exposed to the public
  return {

    // Add items to our basket
    addItem: function( values ) {
      basket.push(values);
    },

    // Get the count of items in the basket
    getItemCount: function () {
      return basket.length;
    },

    // Public alias to a private function
    doSomething: doSomethingPrivate,

    // Get the total value of items in the basket
    getTotal: function () {

      var q = this.getItemCount(),
          p = 0;

      while (q--) {
        p += basket[q].price;
      }

      return p;
    }
  };
})();

// USO
// basketModule regresa un objeto con una API publica
// que podemos usar

basketModule.addItem({
  item: "bread",
  price: 0.5
});

basketModule.addItem({
  item: "butter",
  price: 0.3
});

console.log( basketModule.getItemCount() );

console.log( basketModule.getTotal() );

console.log( basketModule.basket ); //undefined
 // calling a public function that calls a private function
console.log( basketModule.doSomething() );


//Variaciones

//# Import Mixins
//podermos pasar como argumenos variables globales y darles un alias
// var myModule = (function(JQ, _){...})(JQuery, _);

//# Exports
// Global module
// var myModule = (function () {
//
//   // Module object
//   var module = {},
//     privateVariable = "Hello World";
//
//   function privateMethod() {
//     // ...
//   }
//
//   module.publicProperty = "Foobar";
//   module.publicMethod = function () {
//     console.log( privateVariable );
//   };
//
//   return module;
//
// })();


//# ExtJS
// Here, we see an example of how to define a namespace which can then be
// populated with a module containing both a private and public API

// create namespace
// Ext.namespace("myNameSpace");
//
// // create application
// myNameSpace.app = function () {
//
//   // do NOT access DOM from here; elements don't exist yet
//
//   // private variables
//   var btn1,
//       privVar1 = 11;
//
//   // private functions
//   var btn1Handler = function ( button, event ) {
//       console.log( "privVar1=" + privVar1 );
//       console.log( "this.btn1Text=" + this.btn1Text );
//     };
//
//   // public space
//   return {
//     // public properties, e.g. strings to translate
//     btn1Text: "Button 1",
//
//     // public methods
//     init: function () {
//
//       if ( Ext.Ext2 ) {
//
//         btn1 = new Ext.Button({
//           renderTo: "btn1-ct",
//           text: this.btn1Text,
//           handler: btn1Handler
//         });
//
//       } else {
//
//         btn1 = new Ext.Button( "btn1-ct", {
//           text: this.btn1Text,
//           handler: btn1Handler
//         });
//
//       }
//     }
//   };
// }();

//# YUI
// Y.namespace( "store.basket" ) ;
// Y.store.basket = (function () {...})()

//# JQuery
// function library( module ) {
//
//   $( function() {
//     if ( module.init ) {
//       module.init();
//     }
//   });
//
//   return module;
// }
//
// var myLibrary = library(function () {
//
//   return {
//     init: function () {
//       // module implementation
//     }
//   };
// }());

//
// Disadvantages
//
// The disadvantages of the Module pattern are that as we access both public and
// private members differently, when we wish to change visibility, we actually
// have to make changes to each place the member was used.
//
// We also can't access private members in methods that are added to the object
// at a later point. That said, in many cases the Module pattern is still quite
// useful and when used correctly, certainly has the potential to improve the
// structure of our application.

// Other disadvantages include the inability to create automated unit
// tests for private members and additional complexity when bugs require hot fixes.
// It's simply not possible to patch privates. Instead, one must override all
// public methods which interact with the buggy privates. Developers
// can't easily extend privates either, so it's worth remembering privates
//  are not as flexible as they may initially appear.
