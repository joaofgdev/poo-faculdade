// Aula 2 - Programação orientada a objeto 
var Carro = /** @class */ (function () {
    function Carro() {
    }
    Object.defineProperty(Carro.prototype, "cor", {
        get: function () {
            return this._cor;
        },
        set: function (cor) {
            this._cor = cor;
        },
        enumerable: false,
        configurable: true
    });
    return Carro;
}());
// let c = new Carro();
// c.cor = 'Vermelho';
// console.log(c.cor);
// let outroCarro = new Carro();
// outroCarro._cor = "prata";
// console.log(outroCarro._cor);
var Moto = /** @class */ (function () {
    function Moto() {
    }
    Object.defineProperty(Moto.prototype, "cor", {
        get: function () {
            return this._cor;
        },
        set: function (cor) {
            this._cor = cor;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Moto.prototype, "modelo", {
        get: function () {
            return this._modelo;
        },
        set: function (modelo) {
            this._modelo = modelo;
        },
        enumerable: false,
        configurable: true
    });
    return Moto;
}());
var motinha = new Moto();
motinha._cor = "preta";
console.log(motinha._cor);
motinha._modelo = "moto do kramer";
console.log(motinha._modelo);
