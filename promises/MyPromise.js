
// ############### CALLBACK
// function doSomething(callback) {
//   console.log('do something');
//   var value = 42;
//   callback(value);
// }
//
// doSomething(function(value) {
//   console.log('Got a value: ' + value);
// });

// ################### PROMISE STEP 1
// function doSomething(callback) {
//   console.log('do something');
//   return { //returning a poor promise
//     then: function(callback) {
//       var value = 42;
//       callback(value);
//     }
//   };
// }
//
// // console.log(doSomething());
// doSomething().then(function(value) {
//   console.log('Go a value: ' + value);
// });

// ##################### PROMISE STEP 2
// function MyPromise(fn) {
// var callback = null; //Almacena el callback enviado en el then
// // function (result) {
// //   console.log('well... ' + result);
// // };
//
//   this.then = function(cb) {
//     callback = cb;
//   };
//
//   function resolve(value) {
//     // Espera un milisegundo para que se pueda alcance a darle un valor
//     // de funcion a callback a traves de la funcion then
//     setTimeout(function() {
//       callback(value);
//     }, 1);
//   }
//
//   //llamo a la funcion que recibe el constructor de promises y le paso
//   //como argumento la funcion resolve
//   fn(resolve);
// }
// //jUST TO CHEcK VALUES
// // var test = new MyPromise(function(resolve){
// //   var value = 42;
// //   resolve(value);
// // });
// //
// // console.log(test);
//
// function doSomething() {
//   return new MyPromise(function(resolve){
//     var value = 42;
//     resolve(value);
//   });
// }
//
// doSomething().then(function(result) {
//   console.log('well... ' + result);
// });

//  PROMISE STEP 3
// function MyPromise(fn) {
//   var PENDING = 0;
//   var FULFILLED = 1;
//
//   var state = PENDING;
//   var value;
//   var deferred;
//
//   function resolve(newValue) {
//     console.log('returning new value ' + newValue);
//     value = newValue;
//     state = FULFILLED;
//     console.log('se guardan los valores ' + value + ' ' + state);
//     console.log('who is deferred? ' + deferred);
//     if(deferred) {
//       console.log('there is a deferred');
//       handle(deferred);
//     }
//   }
//
//   function handle(onResolved) {
//       console.log('estatus ' + state);
//       if (state === PENDING) {
//         deferred = onResolved; //funcion a poner en espera
//         console.log('new deferred ' + deferred);
//         return;
//       }
//       console.log('call onResolve with argument ' + value);
//       onResolved(value);
//       console.log('end call');
//   }
//
//   this.then = function(onResolved) {
//     console.log('before handle');
//     handle(onResolved);
//     console.log('after handle');
//   };
//   console.log('before fn(resolve)');
//   fn(resolve); //se envia la funcion resolve
//   console.log('after fn(resolve))');
// }
//
//
// //Funcion que por alguna razon va a detener la ejecucion o tardar mucho
// function doSomething() {
//   return new MyPromise(function(resolve){
//       console.log('Promise function as argument');
//     setTimeout(function() {
//       console.log('Promise function as argument after timeout');
//       var value = 42;
//       console.log('calling resolve');
//       resolve(value);
//     }, 10000);
//   });
// }
//
// var promise = doSomething();
// // console.log( promise);
//
// promise.then(function(result) {
//     console.log('well... ' + result);
//   });
//
// console.log('ASYNC MAGIC');
//
// // promise.then(function(result) {
// //   console.log('Again... ' + result);
// // });

// PROMISE STEP 4
// function MyPromise(fn) {
//   var PENDING = 0;
//   var FULFILLED = 1;
//
//   var state = PENDING;
//   var value;
//   var deferred = null;
//
//   function resolve(newValue) {
//     console.log('4. resolving');
//     if(newValue && typeof newValue.then === 'function') {
//       console.log('4.1 is a function');
//       console.log('4.2 chaining, si hay una funcion then se ejecuta');
//       console.log('4.3 a then se le manda resolve como argumento ' + resolve);
//       newValue.then(resolve);
//       return;
//     }
//     console.log('4.4 value was ' + value);
//     console.log('4.4 value is ' + newValue);
//     value = newValue;
//     state = FULFILLED;
//     console.log('4.4 state is ' + state);
//
//     if(deferred) {
//       console.log('4.5 is deferred');
//       handle(deferred);
//     }
//   }
//
//   function handle(handler) {
//       console.log('-4 handleling');
//       if (state === PENDING) {
//         console.log('-4.1 pending state');
//         console.log('-4.2 deferred value ' + handler);
//         deferred = handler;
//         return;
//       }
//
//       if (!handler.onResolved) {
//         console.log('-4.3 handler no tiene onResolve');
//         console.log('-4.4 se llama a handler resolve con el valor ' + value);
//         handler.resolve(value);
//         return;
//       }
//       console.log('-4.5 calling handler.onResolve con valor ' + value);
//       var ret = handler.onResolved(value);
//       console.log('-4.6 se llama handler.resolve con returned value ' + ret);
//       handler.resolve(ret);
//   }
//
//   this.then = function(onResolved) {
//     console.log('3. Executing then');
//     console.log('3.1 returning promise for chaining');
//     return new MyPromise(function(resolve) {
//         console.log('#### Function inside the New Promise returned');
//         console.log('we only call handle with onResolved and resolve');
//         console.log('onResolve viene como parametro en then()');
//         console.log('resolve viene en MyPromise()');
//         handle({
//           onResolved: onResolved,
//           resolve: resolve
//         });
//     });
//   };
//   console.log('1. Inside MyPromise');
//   console.log('1.1 antes de ejectuar fn(resolve)');
//   fn(resolve);
//   console.log('1.2. despues de ejectuar fn(resolve)');
// }
//
//
// var promise = new MyPromise(function(resolve){
//   console.log('2. Dentro de la funcion enviada como parametro a MyPromise');
//   console.log('2.1 Esta es la funcion que tarda, un ajax, una lectura etc. fn(resolve)');
//   console.log('2.2 Esta funcion recibe como resolve ' + resolve);
//   setTimeout(function(){
//   var value= 42;
//   resolve(value);
//   }, 1000);
//   console.log('2.3 Termina declarando su llamada asyncrona');
//   console.log('2.4 Cuando termine su llamada asyncrona llama a resolve(value)');
//   console.log('2.5 value en este caso seria el valor que resulto de esa llamada');
// });
//
// promise
//   .then(function(result) {
//     console.log('well... ' + result);
//     return 88;
//   })
//   .then(function(secondResult) {
//   console.log('Again... ' + secondResult);
// });




///FINAL STEP 5

function MyPromise(fn) {
  var PENDING = 0;
  var FULFILLED = 1;
  var REJECTED = 2;

  var state = PENDING;
  var value;
  var deferred = null;

  function resolve(newValue) {
    try {
      console.log('resolving');
      if(newValue && typeof newValue.then === 'function') {
        console.log('is a function');
        newValue.then(resolve, reject);
        return;
      }

      value = newValue;
      state = FULFILLED;

      if(deferred) {
        console.log('is deferred');
        handle(deferred);
      }
    } catch (e) {
      reject(e);
    }
  }

  function reject(reason) {
    state = REJECTED;
    value = reason;

    if (deferred) {
      handle(deferred);
    }
  }

  function handle(handler) {
      console.log('handleling');
      if (state === PENDING) {
        console.log('pending state');
        deferred = handler;
        return;
      }

      var handlerCallback;

      if (state === FULFILLED) {
        handlerCallback = handler.onResolved;
      } else {
        handlerCallback = handler.onRejected;
      }

      if (!handlerCallback) {
        if (state === FULFILLED) {
          handler.resolve(value);
        } else {
          handler.reject(value);
        }
        return;
      }

      var ret;
      try {
        ret = handlerCallback(value);
      } catch(e) {
        handler.reject(e);
        return;
      }
      handler.resolve(ret);
  }

  this.then = function(onResolved, onRejected) {
    console.log('returning promise');
    return new MyPromise(function(resolve, reject) {
        handle({
          onResolved: onResolved, onRejected: onRejected,
          resolve: resolve,
          reject: reject
        });
    });
  };

  fn(resolve, reject);
}

function somehowGetTheValue() {
  return {value: 42};
  // return {error: 'not value'};
}

var promise = new MyPromise(function(resolve, reject){
  var result = somehowGetTheValue();
  if (result.error) {
    reject(result.error);
  } else {
    resolve(result.value);
  }
});

promise
  .then(function(result, error) {
    if (error) console.error('Error: ' + secondError);
    console.log('well... ' + result);
    return 88;
  })
  .then(function(secondResult, secondError) {
    if (secondError) console.error('Error: ' + secondError);
    console.log('Again... ' + secondResult);
});
