var Livro = /** @class */ (function () {
    function Livro(titulo, autor, anoPublicacao) {
        this.titulo = titulo;
        this.autor = autor;
        if (this.anoPublicacao != undefined) {
            this.anoPublicacao = anoPublicacao;
        }
        else {
            this.anoPublicacao = new Date().getFullYear();
        }
    }
    Livro.prototype.detalhes = function () {
        console.log('Titulo do livro: %s', this.titulo);
        console.log('Autor do livro: %s', this.autor);
        console.log('Ano de publicação do livro: %s', this.anoPublicacao);
    };
    return Livro;
}());
var livrinho = new Livro("Mr Mercedes", "Stephen King", 2000);
livrinho.detalhes();
var livrinho2 = new Livro("Harry Potter", "J.K Rolling");
livrinho2.detalhes();
