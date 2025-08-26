var Item = /** @class */ (function () {
    function Item(nome, preco) {
        this.nome = nome;
        this.preco = preco;
    }
    return Item;
}());
var Pedido = /** @class */ (function () {
    function Pedido(cliente, itens) {
        this.cliente = cliente;
        this.itens = itens;
        this.total = 0;
        this.calcularTotal();
    }
    Pedido.prototype.calcularTotal = function () {
        this.total = this.itens.reduce(function (soma, item) { return soma + item.preco; }, 0);
    };
    Pedido.prototype.mostrarDetalhes = function () {
        console.log("\n--- Detalhes do Pedido ---");
        console.log("Cliente: ".concat(this.cliente.nome, " (").concat(this.cliente.email, ")"));
        console.log("Itens:");
        this.itens.forEach(function (item) {
            console.log("  - ".concat(item.nome, ": R$ ").concat(item.preco.toFixed(2)));
        });
        console.log("Total do Pedido: R$ ".concat(this.total.toFixed(2)));
        console.log("--------------------------");
    };
    return Pedido;
}());
var Cliente = /** @class */ (function () {
    function Cliente(nome, email) {
        this.nome = nome;
        this.email = email;
        console.log("Cliente \"".concat(this.nome, "\" criado."));
    }
    Cliente.prototype.fazerPedido = function (itens) {
        console.log("\nO cliente \"".concat(this.nome, "\" est\u00E1 fazendo um pedido..."));
        var novoPedido = new Pedido(this, itens);
        console.log("Pedido criado com sucesso para ".concat(this.nome, "!"));
        return novoPedido;
    };
    return Cliente;
}());
console.log("Iniciando sistema de e-commerce...");
var clienteJoao = new Cliente('João Carlos', 'joao.carlos.dev@email.com');
console.log("\nMontando carrinho de compras...");
var carrinho = [
    new Item('Placa de Vídeo RTX 4080', 7500.00),
    new Item('Monitor Philips 24"', 850.50),
    new Item('Mouse sem fio', 120.00)
];
var pedidoDoJoao = clienteJoao.fazerPedido(carrinho);
pedidoDoJoao.mostrarDetalhes();
