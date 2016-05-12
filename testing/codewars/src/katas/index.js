var exports = module.exports = {};

//functions to use in compose
exports.add1 = function(a){return a + 1;};
exports.min1 = function(a){return a - 1;};
exports.div2 = function(a){return a / 2;};
exports.add15 = function(a){return a + 15;};
exports.id = function(a){return a;};
exports.addall5 = function(a,b,c,d,e){return a+b+c+d+e;};


exports.derDieDas = function(wort) {
  var n = wort.split(/[aeiouäöü]/i).length - 1;
  if (n < 2) return 'das ' + wort;
  if (n > 3) return 'der ' + wort;
  return 'die ' + wort;
};

exports.tribonacci = function(signature, n){

 for (var i = 0; i < n-3; i++) {
    signature[signature.length] = signature[i] + signature[i+1] + signature[i+2];
  }

  return signature.slice(0, n);
};

exports.compose = function(f, g) {
  return function() {
    return f(g.apply(this, arguments));
  };
};

exports.squareDigits = function(num){
  var splitNum = ('' + num).split('');
  var splitNewNum = splitNum.map(function (val) { return val * val;});
  return Number(splitNewNum.join(''));

};

exports.cleverFlatten = function (lolArray){
  return [].concat.apply([],lolArray);
};

exports.flatten = function(array) {
  var newArray = [];
  var elem;

  for (var i = 0; i < array.length; i++) {
    elem = array[i];
    if (elem instanceof Array) {
      for (var j = 0; j < elem.length; j++){
        newArray[newArray.length] = elem[j];
      }
    }
    else {
      newArray[newArray.length] = elem;
    }
  }

  return newArray;
};

exports.recursiveFlatten = function(array) {
  var newArray = [];
  var recursiveArray = function(arr) {
    var elem;
    for (var i = 0; i < arr.length; i++) {
      elem = arr[i];
      // console.log(elem);
      if (elem instanceof Array) {
        recursiveArray(elem);
      }
      else {
        newArray[newArray.length] = elem;
      }
    }
  };

  recursiveArray(array);
  return newArray;
};
