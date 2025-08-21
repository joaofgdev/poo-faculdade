var Circulo = /** @class */ (function () {
    function Circulo(raio, cor) {
        this.raio = raio;
        if (this._cor != undefined) {
            this._cor = cor;
        }
        else {
            this._cor = 'Preto';
        }
    }
    Circulo.prototype.calcularCircunferencia = function () {
        var valor = 2 * Math.PI * this.raio;
        console.log('Pi do circulo: ', valor);
    };
    return Circulo;
}());
var circulos = new Circulo(5);
circulos.calcularCircunferencia();
var circulo2 = new Circulo(10, 'Vermelho');
circulo2.calcularCircunferencia();
console.log('Cor do circulo: %s', circulo2._cor);
