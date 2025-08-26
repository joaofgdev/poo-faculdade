class Animal {
    nome: string;
    especie: string;
    idade: number

    constructor(nome: string, especie: string, idade: number){
        this.nome = nome;
        this.especie = especie;
        this.idade = idade
    }
    MostraNome(): string{
        return this.nome
    }

    VerificaIdade(idade: number): void{
        if(this.idade >= 0){
            this.idade = idade;
        }else{
            console.log('Valor errado tente novamente')
        }
    }
}

class Consulta {
    data: string;
    animal: Animal;
    private diagnostico: string;

    constructor(data: string){
        this.data = data;
    }


    registrarDiagnostico(diagnostico: string){
        return this.diagnostico = diagnostico
    }

    getDiagnostico(){
         return console.log(`Diagnostico final: ${this.diagnostico}`)
    }

    exibitHistorico( animal: Animal): void{
        console.log(`Nome do Animal: ${animal.nome}`);
        console.log(`Espécie do Animal: ${animal.especie}`)
        console.log(`Data do atendimento: ${this.data}`);
        console.log(this.getDiagnostico());
    }
}

let cachorro = new Animal("Rex", "Cachorro", 5);
let gato = new Animal("Mimi", "Gato", 3);

let consulta1 = new Consulta("26/08/2025");
consulta1.animal = cachorro;
consulta1.registrarDiagnostico("Otite canina");

consulta1.exibitHistorico(cachorro);

let consulta2 = new Consulta("27/08/2025");
consulta2.animal = gato;
consulta2.registrarDiagnostico("Infecção urinária");

consulta2.exibitHistorico(gato);
