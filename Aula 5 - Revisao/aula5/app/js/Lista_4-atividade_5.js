var ContaBancaria = /** @class */ (function () {
    function ContaBancaria(saldo, titular) {
        this.saldo = saldo;
        this.titular = titular;
    }
    ContaBancaria.prototype.getTitular = function () {
        return this.titular;
    };
    ContaBancaria.prototype.setSaldo = function (saldo) {
        if (saldo <= 0) {
            console.log('Saldo negativo ou inesistente....');
        }
        else {
            return saldo;
        }
    };
    return ContaBancaria;
}());
var b1 = new ContaBancaria(0, 'João Carlos');
console.log(b1.setSaldo(34));
console.log(b1.getTitular());
