var Livro = /** @class */ (function () {
    function Livro(titulo, autor, disponivel) {
        this.autor = autor;
        this.disponivel = disponivel;
        this.titulo = titulo;
    }
    Livro.prototype.emprestar = function (disponivel) {
        if (disponivel != true) {
            console.log('Este livro não está disponivel no momento.');
        }
        else {
            disponivel = false;
            console.log('Livro emprestado com suscesso!');
        }
    };
    Livro.prototype.devolver = function (disponivel) {
        if (disponivel == false) {
            disponivel = true;
            console.log('Livro devolvido com sucesso!');
        }
        else {
            console.log('Este livro ainda esta na loja.');
        }
    };
    return Livro;
}());
var b2 = new Livro('Relatos de um gato viajante', 'Um ai', false);
b2.devolver(false);
