var GuardaRoupa = /** @class */ (function () {
    function GuardaRoupa() {
    }
    Object.defineProperty(GuardaRoupa.prototype, "tamanho", {
        get: function () {
            return this._tamanho;
        },
        set: function (tamanho) {
            this._tamanho = tamanho;
        },
        enumerable: false,
        configurable: true
    });
    return GuardaRoupa;
}());
var guardaRoupa = new GuardaRoupa();
guardaRoupa._cor = "Preto";
guardaRoupa._tamanho = "Grande";
guardaRoupa._portas = 3;
guardaRoupa._espelho = true;
console.log("O meu guarda roupa tem %d portas", guardaRoupa._portas);
console.log("O meu guarda roupa é %d", guardaRoupa._tamanho);
console.log("O meu guarda roupa e %d", guardaRoupa._cor);
