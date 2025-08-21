// exercicio 2 
var Animal = /** @class */ (function () {
    function Animal() {
    }
    Object.defineProperty(Animal.prototype, "especie", {
        get: function () {
            return this._especie;
        },
        set: function (especie) {
            this._especie = especie;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Animal.prototype, "idade", {
        get: function () {
            return this._idade;
        },
        set: function (idade) {
            this._idade = idade;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Animal.prototype, "peso", {
        get: function () {
            return this._peso;
        },
        set: function (peso) {
            this._peso = peso;
        },
        enumerable: false,
        configurable: true
    });
    Animal.prototype.alimentar = function () {
        this.peso += 10;
    };
    return Animal;
}());
var cavalo = new Animal();
cavalo._especie = "Cavalo";
cavalo._idade = 12;
cavalo.peso = 120;
console.log("*************************************");
console.log("Especie do Animal: ", cavalo._especie);
console.log("Idade do Animal: %d", cavalo._idade);
console.log("Peso do Animal: %d", cavalo._peso);
console.log("*************************************");
cavalo._idade = 13;
cavalo.alimentar();
console.log("*************************************");
console.log("Especie do Animal: ", cavalo._especie);
console.log("Idade do Animal: %d", cavalo._idade);
console.log("Peso do Animal: %d kg", cavalo._peso);
console.log("*************************************");
