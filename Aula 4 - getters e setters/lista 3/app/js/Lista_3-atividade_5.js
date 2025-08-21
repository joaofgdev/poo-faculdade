var Funcionario = /** @class */ (function () {
    function Funcionario(nome, cargo) {
        this.nome = nome;
        this.cargo = cargo;
        this.salario = 0;
    }
    Funcionario.prototype.definirSalario = function (valor) {
        if (valor > 1000) {
            this.salario = valor;
        }
        else {
            console.log("Salário deve ser maior que 1000");
        }
    };
    Funcionario.prototype.getSalario = function () {
        return this.salario;
    };
    Funcionario.prototype.aumentarSalario = function (percentual) {
        this.salario = this.salario + (this.salario * percentual / 100);
    };
    Funcionario.prototype.exibirInfo = function () {
        console.log("Nome: ".concat(this.nome, ", Cargo: ").concat(this.cargo, ", Sal\u00E1rio: R$ ").concat(this.salario));
    };
    return Funcionario;
}());
// Teste 1: Funcionario com salário válido
var func1 = new Funcionario("João", "Desenvolvedor");
func1.definirSalario(3000);
func1.exibirInfo();
func1.aumentarSalario(10);
console.log("Ap\u00F3s aumento de 10%: R$ ".concat(func1.getSalario()));
// Teste 2: Funcionario com salário inválido
var func2 = new Funcionario("Maria", "Analista");
func2.definirSalario(800);
func2.exibirInfo();
func2.definirSalario(2500);
func2.aumentarSalario(15);
console.log("Maria ap\u00F3s sal\u00E1rio v\u00E1lido e aumento: R$ ".concat(func2.getSalario()));
