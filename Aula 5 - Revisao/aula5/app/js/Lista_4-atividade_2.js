var Produto = /** @class */ (function () {
    function Produto(nome, preco) {
        this.nome = nome;
        this.preco = preco;
    }
    Produto.prototype.calcularDesconto = function (porcentagem) {
        var desconto = this.preco * (porcentagem / 100);
        return this.preco - desconto;
    };
    return Produto;
}());
var a2 = new Produto('celular', 1200);
console.log("Valor do ".concat(a2.nome, ", sem desconto ").concat(a2.preco, ", com desconto ").concat(a2.calcularDesconto(20)));
