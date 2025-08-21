class Pessoa {
    private nome: string;
    private idade: number;

    public constructor(nome: string, idade: number){
        this.nome = nome;
        this.idade = idade;   
    }

    getNome(): string{
        return this.nome;
    }

    getIdade(): number {
        return this.idade;
    }

    setIdade(novaIdade: number){
        if(novaIdade > 0){
            this.idade = novaIdade;
            console.log(this.idade)
        }
        else {
            console.log('Valor informado é negativo, tente novamente....');
        }
    }
}

let a1 = new Pessoa("João Carlos", 18);
console.log(a1.getNome());
console.log(a1.getIdade());
console.log(a1.setIdade(19));