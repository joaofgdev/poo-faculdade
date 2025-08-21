// atividade 7
var Computador = /** @class */ (function () {
    function Computador() {
    }
    Object.defineProperty(Computador.prototype, "marca", {
        get: function () {
            return this._marca;
        },
        set: function (marca) {
            this._marca = marca;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Computador.prototype, "ram", {
        get: function () {
            return this._ram;
        },
        set: function (ram) {
            this._ram = ram;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Computador.prototype, "ligado", {
        get: function () {
            return this._ligado;
        },
        set: function (ligado) {
            this._ligado = ligado;
        },
        enumerable: false,
        configurable: true
    });
    Computador.prototype.ligar = function () {
        this._ligado = true;
    };
    return Computador;
}());
var notebook = new Computador();
notebook.marca = "Samsung";
notebook.ram = 8;
notebook.ligado = false;
console.log("*************************");
console.log("Marca: ", notebook.marca);
console.log("Memoria Ram: %d gb", notebook.ram);
console.log("LIgado: ", notebook.ligado);
console.log("*************************");
notebook.ram = 24;
notebook.ligar();
console.log("*************************");
console.log("Marca: ", notebook.marca);
console.log("Memoria Ram: %d gb", notebook.ram);
console.log("LIgado: ", notebook.ligado);
console.log("*************************");
