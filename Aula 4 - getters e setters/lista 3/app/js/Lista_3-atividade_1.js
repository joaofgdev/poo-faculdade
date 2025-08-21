var Pessoa = /** @class */ (function () {
    function Pessoa(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }
    Pessoa.prototype.getNome = function () {
        return this.nome;
    };
    Pessoa.prototype.getIdade = function () {
        return this.idade;
    };
    Pessoa.prototype.setIdade = function (novaIdade) {
        if (novaIdade > 0) {
            this.idade = novaIdade;
            console.log(this.idade);
        }
        else {
            console.log('Valor informado é negativo, tente novamente....');
        }
    };
    return Pessoa;
}());
var a1 = new Pessoa("João Carlos", 18);
console.log(a1.getNome());
console.log(a1.getIdade());
console.log(a1.setIdade(19));
