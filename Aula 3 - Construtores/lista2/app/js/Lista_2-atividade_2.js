var Retangulo = /** @class */ (function () {
    function Retangulo(largura, altura) {
        this.largura = largura;
        this.altura = altura;
    }
    Retangulo.prototype.calcularArea = function () {
        console.log(this.altura);
        console.log(this.largura);
    };
    return Retangulo;
}());
var triangulo = new Retangulo(5, 10);
triangulo.calcularArea();
