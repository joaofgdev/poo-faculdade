var Veiculo = /** @class */ (function () {
    function Veiculo(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }
    Veiculo.prototype.descrever = function (detalhado) {
        if (detalhado === true) {
            return 'Veiculo: ' + this.marca + ' ' + this.modelo + ' (descrição detalhada) ';
        }
        else {
            return 'Veiculo: ' + this.marca + ' ' + this.modelo;
        }
    };
    return Veiculo;
}());
var carro = new Veiculo("Toyota", "Corolla");
console.log(carro.descrever());
console.log(carro.descrever(true));
