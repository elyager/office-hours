//El patron constructor es un patron de creacion que nos permite crear
// objetos, hay varias formas de crear objetos en javascript pero usando
// el patron de constructor nos permite inicializarle propiedades a suerte
// de un utilizarlo como si fuera un objeto derivado de una clase

// Es basicamente una funcion constructora (que por estandar se inicializa con
// letra mayuscula) que no es invocada normalmente si no que se utiliza el operador
//   new para indicar que queremos se cree un objeto a partir de esa función.
//   this hace referencia al objeto creado.

function Saiyajin( name, level, type, ki ) {

  this.name = name;
  this.level = level;
  this.type = type;
  this.ki = ki;

  this.getDescription = function () {
    return 'my name is ' + this.name + ' and I have a ki of ' + this.ki;
  };
}

// Usage:

// We can create new instances of the car
var goku = new Saiyajin( 'Goku', 'Baja', 'Puro', 1500000000  );
var gohan = new Saiyajin( 'Gohan', 'Alta', 'Mixto', 200000  );

// and then open our browser console to view the
// output of the toString() method being called on
// these objects
console.log( goku.getDescription() );
console.log( gohan.getDescription() );


console.log('-------------------------------------------------------------');

//###### Constructors with prototypes
function SaiyajinProto( name, level, type, ki ) {

  this.name = name;
  this.level = level;
  this.type = type;
  this.ki = ki;

}

// Para evitar redefinir la funcion getDescription() en cada instancia
// la definimos en el prototipo para que se accese a ella siempre haciendo
// referencia al mismo espacio en memoria.
SaiyajinProto.prototype.getDescription = function () {
  return 'my name is ' + this.name + ' and I have a ki of ' + this.ki;
};

SaiyajinProto.prototype.skill = 'Tragones';

// Usage:
var vacio = new SaiyajinProto();
var vegeta = new SaiyajinProto( 'Vegeta', 'Alta', 'Puro', 1430000000  );

//Regresa el prototipo del objeto
console.log( vacio );
console.log( Object.getPrototypeOf(vacio) );
console.log( vegeta );
console.log( Object.getPrototypeOf(vegeta) );

console.log('-------------------------------------------------------------');

//Verificar si se tiene una propiedad
var prop = 'skill';
if (!vegeta.hasOwnProperty(prop)) {
  console.log(prop + ' no pertenece a la instancia');
}

prop = 'name';
if (vegeta.hasOwnProperty(prop)) {
  console.log(prop + ' si pertenece a la instancia');
}

console.log('-------------------------------------------------------------');
//En el caso de no tener construcores y solo crear objetos a traves de
// Object.create es cuando nos viene util ell isPrototypeOf

if (vegeta instanceof SaiyajinProto) {
  console.log(vegeta.name + " is instance of SaiyajinProto");
}

if (SaiyajinProto.prototype.isPrototypeOf(vegeta)) {
  console.log(vegeta.name + " is prototype of SaiyajinProto");
}

var otroSaiyanjin = Object.create(SaiyajinProto);
console.log(otroSaiyanjin);

if (SaiyajinProto.isPrototypeOf(otroSaiyanjin)) {
  console.log("Si es su prototipo");
}
