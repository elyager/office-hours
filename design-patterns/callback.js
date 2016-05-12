//Callbacks son también conocidos como Higher-order Functions
// En Java las funciones son first-class objets significa que son
// objetos y se pueden usar como argumentos, almacenar en variables, retornar y
// crear dentro de funciones.

// Una funcion callback es una funcion que es pasada como argumento de otra
// funcion

//como el callback es una inner function debemos tener cuidado con el uso del
// this dentro de callback, recuerden guardarlo en una variable local para mantener
// el contexto

//Beneficios
// DRY
// Implementar una mejor abstracion donde se pueden tener funciones mas genericas
// Have better maintainability
// Codigo mantenible y legible

//USOS
// Ejecuciones asyncronas, como HTTP request
// En Event Listeners/Handlers
// En setTimeout y setInterval

var friends = ["Mike", "Stacy", "Andy", "Rick"];

//forEach(callback)
friends.forEach(function (eachName, index){
console.log(index + 1 + ". " + eachName); // 1. Mike, 2. Stacy, 3. Andy, 4. Rick​
});

//**Callback Functions Are Closures**
// Cunado pasas una funcion como argumento el callback es ejecutado en la funcion
// que lo contiene en algun momento esto significa que es definida dentro de la
// funcion por lo tanto es un closure

// global variable​
var allUserData = [];

function logStuff (userData) {
    if ( typeof userData === "string")
    {
        console.log(userData);
    }
    else if ( typeof userData === "object")
    {
        for (var item in userData) {
            console.log(item + ": " + userData[item]);
        }
    }
}

function getInput (options, callback) {
    allUserData.push (options);
    callback (options);
}

getInput ({name:"Rich", speciality:"JavaScript"}, logStuff);
getInput ('Cadena de texto', logStuff);

var generalLastName = "Clinton";

function getInput (options, callback) {
  allUserData.push (options);
  //podemos pasar variables al callback, tanto globales como locales de
  // la funcion que la contiene
  // es necesario checar si es una funcion antes de ejecutarla
  if (typeof callback === "function") {
     callback (generalLastName, options);
  }
}

//My Own Callback Implementation

function getMessage(firstName, lastName, ageInYears, callback) {
  var fullName = firstName + ' ' + lastName;
  var ageInMonths = ageInYears * 12;
  callback(fullName, ageInMonths);
}

getMessage('Erik', 'Ochoa', 29, function(name, age){
    console.log(name + " has " + age + ' months living in this earth.');
});

getMessage('Erik', 'Ochoa', 29, function(name, age){
  console.log(name + " died at after " + age + ' months of living in this earth.');
});

// ### Callback HEll Solutions
// Nombre las funciones que vas a pasar como argumento en lugar de pasar anonimas.
// Modularidad: Separa el codigo en modulos.
