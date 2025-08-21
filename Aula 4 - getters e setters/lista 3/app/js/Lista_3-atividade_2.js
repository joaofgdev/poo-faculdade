var ContaBancaria = /** @class */ (function () {
    function ContaBancaria(numeroConta, saldo) {
        this.numeroConta = numeroConta;
        this.saldo = 0;
    }
    ContaBancaria.prototype.getSaldo = function () {
        return this.saldo;
    };
    ContaBancaria.prototype.depositar = function (valor) {
        if (valor > 0) {
            this.saldo += valor;
        }
        else {
            console.log('Valor invalido tente novamente...');
        }
    };
    ContaBancaria.prototype.sacar = function (valor) {
        if (valor <= this.saldo && valor > 0) {
            return valor - this.saldo;
        }
        else {
            console.log('Valor invalido tente novamente...');
        }
    };
    return ContaBancaria;
}());
var b1 = new ContaBancaria("13553378669554", 20);
console.log(b1.depositar(25));
console.log(b1.getSaldo);
console.log(b1.sacar(15));
console.log(b1.getSaldo);
