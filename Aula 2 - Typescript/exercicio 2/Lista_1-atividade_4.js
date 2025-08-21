// exercicio 4 
var Funcinario = /** @class */ (function () {
    function Funcinario() {
    }
    Object.defineProperty(Funcinario.prototype, "nome", {
        get: function () {
            return this._nome;
        },
        set: function (nome) {
            this._nome = nome;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Funcinario.prototype, "cargo", {
        get: function () {
            return this._cargo;
        },
        set: function (cargo) {
            this._cargo = cargo;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Funcinario.prototype, "salario", {
        get: function () {
            return this._salario;
        },
        set: function (salario) {
            this._salario = salario;
        },
        enumerable: false,
        configurable: true
    });
    Funcinario.prototype.aumento = function () {
        this._salario *= 1.10;
    };
    return Funcinario;
}());
var mecanico = new Funcinario();
mecanico._nome = "Roberto";
mecanico._cargo = "Mecanico";
mecanico._salario = 1850;
var fulaninho = new Funcinario();
fulaninho._nome = "Marquinhos";
fulaninho._cargo = "Engenheiro";
fulaninho._salario = 3500;
console.log("**********************************");
console.log("*** Sistema de Funcionarios ***");
console.log('Nome: ', mecanico.nome);
console.log("Cargo do funcionario: ", mecanico.cargo);
console.log("Salario: %d", mecanico.salario);
console.log("**********************************");
console.log("**********************************");
console.log('Nome: ', fulaninho.nome);
console.log("Cargo do funcionario: ", fulaninho.cargo);
console.log("Salario: %d", fulaninho.salario);
console.log("**********************************");
console.log("** 5 dias depois .... ***");
mecanico.aumento();
fulaninho._cargo = 'Engenheiro - senior';
console.log("**********************************");
console.log("*** Sistema de Funcionarios ***");
console.log('Nome: ', mecanico.nome);
console.log("Cargo do funcionario: ", mecanico.cargo);
console.log("Salario: %d", mecanico.salario);
console.log("**********************************");
console.log("**********************************");
console.log('Nome: ', fulaninho.nome);
console.log("Cargo do funcionario: ", fulaninho.cargo);
console.log("Salario: %d", fulaninho.salario);
console.log("**********************************");
