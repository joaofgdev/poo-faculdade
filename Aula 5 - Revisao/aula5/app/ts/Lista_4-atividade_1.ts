class Pessoa{
    nome: string
    idade: number

    getNome(): string{
        return this.nome;
    }
    
    setNome(nome: string): void{
        this.nome = nome;
    }

    getIdade(): number{
        return this.idade;
    }
    setIdade(idade: number){
        this.idade = idade;
    }

}

let a1 = new Pessoa();
a1.nome = 'João Carlos';
a1.idade = 18;

console.log(`Ola, meu nome é ${a1.nome} e eu tenho ${a1.idade} anos`);


