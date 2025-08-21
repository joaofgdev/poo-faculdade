var Produtos = /** @class */ (function () {
    function Produtos() {
    }
    Object.defineProperty(Produtos.prototype, "nome", {
        get: function () {
            return this._nome;
        },
        set: function (nome) {
            this._nome = nome;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Produtos.prototype, "quantidade", {
        get: function () {
            return this._quantidade;
        },
        set: function (quantidade) {
            this._quantidade = quantidade;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Produtos.prototype, "preco", {
        get: function () {
            return this._preco;
        },
        set: function (preco) {
            this._preco = preco;
        },
        enumerable: false,
        configurable: true
    });
    Produtos.prototype.vender = function () {
        this.quantidade -= 1;
    };
    return Produtos;
}());
var notebook = new Produtos();
notebook.nome = "Samsung Book - 4";
notebook.preco = 200;
notebook._quantidade = 45;
var celular = new Produtos();
celular.nome = "Samsung S25";
celular.preco = 1560;
celular._quantidade = 200;
console.log('=== Produtos ===');
console.log('Nome: ', notebook.nome);
console.log("Preço: ", notebook.preco);
console.log("Quantidade disponivel: ", notebook.quantidade);
console.log("================");
console.log("================");
console.log('Nome: ', celular.nome);
console.log("Preço: ", celular.preco);
console.log("Quantidade disponivel: ", celular.quantidade);
console.log("================");
notebook.vender();
notebook.vender();
notebook.vender();
notebook.vender();
notebook.vender();
celular.preco = 1400;
console.log('=== Produtos ===');
console.log('Nome: ', notebook.nome);
console.log("Preço: ", notebook.preco);
console.log("Quantidade disponivel: ", notebook.quantidade);
console.log("================");
console.log("================");
console.log('Nome: ', celular.nome);
console.log("Preço: ", celular.preco);
console.log("Quantidade disponivel: ", celular.quantidade);
console.log("================");
