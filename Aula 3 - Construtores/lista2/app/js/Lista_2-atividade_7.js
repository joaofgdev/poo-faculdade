var Contador = /** @class */ (function () {
    function Contador(valor) {
        this.valor = valor;
    }
    Contador.prototype.incrementar = function () {
        return this.valor += 1;
    };
    Contador.prototype.obterValor = function () {
        console.log(this.valor);
    };
    return Contador;
}());
var valor = new Contador(0);
valor.incrementar();
valor.incrementar();
valor.incrementar();
valor.obterValor();
