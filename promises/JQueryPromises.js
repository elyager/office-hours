var myVar;

var setVal = function() {
  // var deferred = new $.Deferred()
  var deferred = $.Deferred();
  var oneOrTwo = Math.ceil(Math.random() * 2);

  setTimeout(function(){
    myVar = oneOrTwo;
    if (myVar == 1) {
      deferred.resolve('Retuned value: todo bien');
    } else {
      deferred.reject(new Error('Valiste madre'));
    }
  }, 500);

  return deferred.promise();
};

// setVal()
//   .then(function(result){
//     console.log(result);
//     return 'otro valor';
//   },
//   function(error){
//     console.log(error);
//   })
//   .then(function(result){
//     console.log(result);
//   });

setVal()
  .done(successMsg)
  .fail(logError)
  .always(sayGoodbye);

function sayGoodbye(){
    console.log('I Always run');
}
function logError(err) {
  console.log(err);
}
function successMsg(result) {
  console.log(result);
}

console.log('this has no problem running, YEII! ASYNC MAGIC');
console.log(myVar);
