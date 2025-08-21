var Biblioteca = /** @class */ (function () {
    function Biblioteca() {
    }
    Object.defineProperty(Biblioteca.prototype, "titulo", {
        get: function () {
            return this._titulo;
        },
        set: function (titulo) {
            this._titulo = titulo;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Biblioteca.prototype, "autor", {
        get: function () {
            return this._autor;
        },
        set: function (autor) {
            this._autor = autor;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Biblioteca.prototype, "emprestimo", {
        get: function () {
            return this._emprestimo;
        },
        set: function (emprestimo) {
            this._emprestimo = emprestimo;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Biblioteca.prototype, "lido", {
        get: function () {
            return this._lido;
        },
        set: function (lido) {
            this._lido = lido;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Biblioteca.prototype, "porcentagemDeLeitura", {
        get: function () {
            return this._porcentagemDeLeitura;
        },
        set: function (porcentagemDeLeitura) {
            this._porcentagemDeLeitura = porcentagemDeLeitura;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Biblioteca.prototype, "numeroDePaginas", {
        get: function () {
            return this._numeroDePaginas;
        },
        set: function (numeroDePaginas) {
            this._numeroDePaginas = numeroDePaginas;
        },
        enumerable: false,
        configurable: true
    });
    Biblioteca.prototype.emprestado = function () {
        this._emprestimo = "Sim";
    };
    Biblioteca.prototype.lendo = function () {
        this._lido = "Sim";
    };
    Biblioteca.prototype.leitura = function () {
        this._porcentagemDeLeitura += 10;
    };
    return Biblioteca;
}());
var livro = new Biblioteca();
livro.autor = "Stephen King";
livro.titulo = 'Mr. Mercedes';
livro.emprestimo = "Não";
livro.porcentagemDeLeitura = 0;
livro.numeroDePaginas = 350;
livro.lido = "Não";
console.log("=== Detalhes do Livro ===");
console.log("Título:", livro.titulo);
console.log("Autor:", livro.autor);
console.log("Número de Páginas:", livro.numeroDePaginas);
console.log("Está emprestado?", livro.emprestimo);
console.log("Porcentagem de Leitura:", livro.porcentagemDeLeitura + "%");
console.log("Esta Lendo?", livro.lido);
livro.emprestado();
livro.lendo();
livro.porcentagemDeLeitura = 20;
console.log("=== Detalhes do Livro ===");
console.log("Título:", livro.titulo);
console.log("Autor:", livro.autor);
console.log("Número de Páginas:", livro.numeroDePaginas);
console.log("Está emprestado?", livro.emprestimo);
console.log("Porcentagem de Leitura:", livro.porcentagemDeLeitura + "%");
console.log("Esta Lendo?", livro.lido);
livro.leitura();
livro.leitura();
console.log("=== Detalhes do Livro ===");
console.log("Título:", livro.titulo);
console.log("Autor:", livro.autor);
console.log("Número de Páginas:", livro.numeroDePaginas);
console.log("Está emprestado?", livro.emprestimo);
console.log("Porcentagem de Leitura:", livro.porcentagemDeLeitura + "%");
console.log("Esta Lendo?", livro.lido);
