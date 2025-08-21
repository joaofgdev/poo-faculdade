class Pessoa{
    nome: string;
    idade: number;

    constructor(nome?: string, idade?: number){
        if(nome != undefined){
            this.nome = nome;
        }
        else{
            this.nome = "Anonimo";
        }

        if(idade != undefined){
            this.idade = idade;
        }
        else{
            this.idade = 0;
        }
    }

    apresentar(){
        console.log('Ola meu nome é %s e eu tenho %d anos', this.nome, this.idade);
    }
}

let a1 = new Pessoa("João Carlos", 18);
a1.apresentar();

let a2 = new Pessoa();
a2.apresentar();