//La diferencia de este patron con el simple modulo es que todas las funciones y
// variables se definen privadas y se regresa un objeto anonimo con los apuntadores
// hacia las que se quieran revelar (es decir hacer publicas)

//Es mucho mas claro y legible pero tiene la DESVENTAJA de que no se puede
// sobreescribir las funciones
// Disadvantages
//
// A disadvantage of this pattern is that if a private function refers to a public
// function, that public function can't be overridden if a patch is necessary.
// This is because the private function will continue to refer to the private
// implementation and the pattern doesn't apply to public members, only to functions.
//
// Public object members which refer to private variables are also subject to t
// he no-patch rule notes above.
//
// As a result of this, modules created with the Revealing Module pattern may be
//  more fragile than those created with the original Module pattern, so care
//  should be taken during usage.

var myRevealingModule = (function () {

        var privateCounter = 0;

        function privateFunction() {
            privateCounter++;
        }

        function publicFunction() {
            publicIncrement();
        }

        function publicIncrement() {
            privateFunction();
        }

        function publicGetCount(){
          return privateCounter;
        }

        // Reveal public pointers to
        // private functions and properties

       return {
            start: publicFunction,
            increment: publicIncrement,
            count: publicGetCount
        };

    })();

myRevealingModule.start();
myRevealingModule.increment();
myRevealingModule.increment();
myRevealingModule.increment();
console.log(myRevealingModule.count());
