class Contador{
    private valor: number;

    constructor(valor: number){
        this.valor = valor;
    }

    incrementar(): number{
        return this.valor += 1;
    }

    obterValor(): void{
        console.log(this.valor);
    }
}

let valor = new Contador(0);
valor.incrementar();
valor.incrementar();
valor.incrementar();
valor.obterValor();