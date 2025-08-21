var Funcionario = /** @class */ (function () {
    function Funcionario(nome, departameto) {
        this.nome = nome;
        this.salario = this.salario;
        if (this.departamento != undefined) {
            this.departamento = departameto;
        }
        else {
            this.departamento = 'Geral';
        }
    }
    Funcionario.prototype.ajustaSalario = function (valor) {
        if (typeof valor === "number") {
            this.salario += this.salario * (valor / 100);
        }
        else if (typeof valor === 'string') {
            var novoValor = parseInt(valor);
            this.salario = novoValor;
        }
        else {
            console.log('Valor invalido tente novamente.');
        }
    };
    return Funcionario;
}());
var funcionario1 = new Funcionario("Robertinho", 'Estoque');
funcionario1.ajustaSalario(10);
