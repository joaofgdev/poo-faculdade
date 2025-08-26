var Pessoa = /** @class */ (function () {
    function Pessoa() {
    }
    Pessoa.prototype.getNome = function () {
        return this.nome;
    };
    Pessoa.prototype.setNome = function (nome) {
        this.nome = nome;
    };
    Pessoa.prototype.getIdade = function () {
        return this.idade;
    };
    Pessoa.prototype.setIdade = function (idade) {
        this.idade = idade;
    };
    return Pessoa;
}());
var a1 = new Pessoa();
a1.nome = 'João Carlos';
a1.idade = 18;
console.log("Ola, meu nome \u00E9 ".concat(a1.nome, " e eu tenho ").concat(a1.idade, " anos"));
