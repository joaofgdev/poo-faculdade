// exercicio 6

class Filme{
    _titulo: string;
    _diretor: string;
    _duracao: number;
    _vizualizacao: boolean;

    get titulo(): string{
        return this._titulo;
    }
    set titulo(titulo: string){
        this._titulo = titulo;
    }

    get diretor(): string{
        return this._diretor;
    }
    set diretor(diretor: string){
        this._diretor = diretor;
    }

    get duracao(){
        return this._duracao;
    }
    set duracao(duracao: number){
        this._duracao = duracao;
    }

    get vizualizacao(): boolean{
        return this._vizualizacao;
    }
    set vizualizacao(vizualizacao: boolean){
        this._vizualizacao = vizualizacao
    }

    assistir(): void{
        this._vizualizacao = true;
    }
}

let carros = new Filme();
carros.titulo = 'Carros';
carros.diretor = "John Lasseter";
carros.duracao = 120;
carros.vizualizacao = false;

console.log("*********************************")
console.log('Nome: ', carros.titulo);
console.log('Diretor: ', carros.diretor);
console.log('Duração: %d minutos', carros.duracao);
console.log('vizualizado: ', carros.vizualizacao);
console.log("*********************************")

let divertidamente = new Filme();
divertidamente.titulo = 'Divertidamente';
divertidamente.diretor = "Kelsey Mann";
divertidamente.duracao = 81;
divertidamente.vizualizacao = false;

console.log("*********************************")
console.log('Nome: ',   divertidamente.titulo);
console.log('Diretor: ', divertidamente.diretor);
console.log('Duração: %d minutos', divertidamente.duracao);
console.log('vizualizado: ', divertidamente.vizualizacao);
console.log("*********************************")


carros._duracao = 150;
divertidamente.assistir()

console.log("*********************************")
console.log('Nome: ', carros.titulo);
console.log('Diretor: ', carros.diretor);
console.log('Duração: %d minutos', carros.duracao);
console.log('vizualizado: ', carros.vizualizacao);
console.log("*********************************")

console.log("*********************************")
console.log('Nome: ',   divertidamente.titulo);
console.log('Diretor: ', divertidamente.diretor);
console.log('Duração: %d minutos', divertidamente.duracao);
console.log('vizualizado: ', divertidamente.vizualizacao);
console.log("*********************************")
