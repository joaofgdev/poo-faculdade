class Funcionario{
    nome: string;
    departamento: string;
    public salario: number;

    constructor(nome: string, departameto?: string){
        this.nome = nome;
        this.salario = this.salario
        if(this.departamento != undefined){
            this.departamento = departameto
        } else{
            this.departamento = 'Geral';
        }

    }

    ajustaSalario(aumentoPercentual: number): void;
    ajustaSalario(novoValor: string): void;

    ajustaSalario(valor: number | string ): void{
        if(typeof valor === "number"){
            this.salario += this.salario * (valor / 100);
        }else if( typeof valor === 'string'){
           let novoValor = parseInt(valor);
           this.salario = novoValor;
        }
        else{
            console.log('Valor invalido tente novamente.');
        }
    }
}

let funcionario1 = new Funcionario("Robertinho", 'Estoque',);
funcionario1.ajustaSalario(10)

