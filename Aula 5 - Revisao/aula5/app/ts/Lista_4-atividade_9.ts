class Item {
    nome: string;
    preco: number;

    constructor(nome: string, preco: number) {
        this.nome = nome;
        this.preco = preco;
    }
}

class Pedido {
    itens: Item[];
    total: number;
    cliente: Cliente;

    constructor(cliente: Cliente, itens: Item[]) {
        this.cliente = cliente;
        this.itens = itens;
        this.total = 0;
        this.calcularTotal();
    }

    private calcularTotal(): void {
        this.total = this.itens.reduce((soma, item) => soma + item.preco, 0);
    }
    
    public mostrarDetalhes(): void {
        console.log(`\n--- Detalhes do Pedido ---`);
        console.log(`Cliente: ${this.cliente.nome} (${this.cliente.email})`);
        console.log("Itens:");
        this.itens.forEach(item => {
            console.log(`  - ${item.nome}: R$ ${item.preco.toFixed(2)}`);
        });
        console.log(`Total do Pedido: R$ ${this.total.toFixed(2)}`);
        console.log(`--------------------------`);
    }
}
class Cliente {
    nome: string;
    email: string;

    constructor(nome: string, email: string) {
        this.nome = nome;
        this.email = email;
        console.log(`Cliente "${this.nome}" criado.`);
    }

    public fazerPedido(itens: Item[]): Pedido {
        console.log(`\nO cliente "${this.nome}" está fazendo um pedido...`);
        const novoPedido = new Pedido(this, itens);
        console.log(`Pedido criado com sucesso para ${this.nome}!`);
        return novoPedido;
    }
}


console.log("Iniciando sistema de e-commerce...");

const clienteJoao = new Cliente('João Carlos', 'joao.carlos.dev@email.com');

console.log("\nMontando carrinho de compras...");
const carrinho: Item[] = [
    new Item('Placa de Vídeo RTX 4080', 7500.00),
    new Item('Monitor Philips 24"', 850.50),
    new Item('Mouse sem fio', 120.00)
];

const pedidoDoJoao = clienteJoao.fazerPedido(carrinho);
pedidoDoJoao.mostrarDetalhes();