var Pessoa = /** @class */ (function () {
    function Pessoa(nome, idade) {
        if (nome != undefined) {
            this.nome = nome;
        }
        else {
            this.nome = "Anonimo";
        }
        if (idade != undefined) {
            this.idade = idade;
        }
        else {
            this.idade = 0;
        }
    }
    Pessoa.prototype.apresentar = function () {
        console.log('Ola meu nome é %s e eu tenho %d anos', this.nome, this.idade);
    };
    return Pessoa;
}());
var a1 = new Pessoa("João Carlos", 18);
a1.apresentar();
var a2 = new Pessoa();
a2.apresentar();
