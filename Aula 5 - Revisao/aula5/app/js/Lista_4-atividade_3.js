var Veiculo = /** @class */ (function () {
    function Veiculo(marca, ano) {
        this.marca = marca;
        this.ano = ano;
    }
    Veiculo.prototype.exibirInfo = function () {
        console.log("Carro ".concat(this.marca, ", do ano ").concat(this.ano));
    };
    return Veiculo;
}());
var a3 = new Veiculo('Ford ka', 2015);
a3.exibirInfo();
