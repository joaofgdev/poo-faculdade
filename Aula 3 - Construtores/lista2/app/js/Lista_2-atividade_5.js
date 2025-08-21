var Calculadora = /** @class */ (function () {
    function Calculadora() {
    }
    Calculadora.prototype.somar = function (a, b) {
        return a + b;
    };
    return Calculadora;
}());
var um = new Calculadora();
console.log(um.somar(2, 3));
console.log(um.somar('hello', 'word'));
