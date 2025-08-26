class Produto{
    nome: string;
    preco: number;

    constructor(nome: string, preco:number){
        this.nome = nome;
        this.preco = preco;
    }

    calcularDesconto(porcentagem: number){
        let desconto = this.preco * (porcentagem / 100); 
        return this.preco - desconto;
    }
}

let a2 = new Produto('celular', 1200);

console.log(`Valor do ${a2.nome}, sem desconto ${a2.preco}, com desconto ${a2.calcularDesconto(20)}`)