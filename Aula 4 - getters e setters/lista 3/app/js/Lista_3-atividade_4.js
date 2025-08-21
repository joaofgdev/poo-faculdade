var Livro = /** @class */ (function () {
    function Livro(titulo, autor, anoPublicacao) {
        this.titulo = titulo;
        this.autor = autor;
        var anoAtual = new Date().getFullYear();
        this.anoPublicacao = anoPublicacao <= anoAtual ? anoPublicacao : anoAtual;
    }
    Livro.prototype.getTitulo = function () {
        return this.titulo;
    };
    Livro.prototype.getAutor = function () {
        return this.autor;
    };
    Livro.prototype.getAnoPublicacao = function () {
        return this.anoPublicacao;
    };
    Livro.prototype.exibirDetalhes = function () {
        console.log("T\u00EDtulo: ".concat(this.titulo));
        console.log("Autor: ".concat(this.autor));
        console.log("Ano: ".concat(this.anoPublicacao, "\n"));
    };
    return Livro;
}());
// Teste 1: Livro válido
var livro1 = new Livro("1984", "George Orwell", 1949);
livro1.exibirDetalhes();
// Teste 2: Livro com ano futuro (inválido)
var livro2 = new Livro("Livro do Futuro", "Autor X", 2030);
livro2.exibirDetalhes();
