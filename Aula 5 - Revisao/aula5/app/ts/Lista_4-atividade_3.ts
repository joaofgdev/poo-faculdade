class Veiculo{
    marca: string;
    ano: number;

    constructor(marca:string, ano: number){
        this.marca = marca;
        this.ano = ano;
    }

    exibirInfo(){
        console.log(`Carro ${this.marca}, do ano ${this.ano}`);
    }
}

let a3 = new Veiculo('Ford ka', 2015);
a3.exibirInfo();