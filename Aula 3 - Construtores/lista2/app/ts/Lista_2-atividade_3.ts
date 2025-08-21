class Livro{
    titulo: string;
    autor: string;
    anoPublicacao: number;

    constructor(titulo: string, autor: string, anoPublicacao?: number){
        this.titulo = titulo;
        this.autor = autor;

        if(this.anoPublicacao != undefined){
            this.anoPublicacao = anoPublicacao;
        }
        else{
            this.anoPublicacao = new Date().getFullYear();
        }
    }

    detalhes(){
        console.log('Titulo do livro: %s', this.titulo);
        console.log('Autor do livro: %s', this.autor);
        console.log('Ano de publicação do livro: %s', this.anoPublicacao);
    }
}

let livrinho = new Livro("Mr Mercedes", "Stephen King", 2000);
livrinho.detalhes();

let livrinho2 = new Livro("Harry Potter", "J.K Rolling", );
livrinho2.detalhes();