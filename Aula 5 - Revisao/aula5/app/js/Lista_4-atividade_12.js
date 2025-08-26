var Animal = /** @class */ (function () {
    function Animal(nome, especie, idade) {
        this.nome = nome;
        this.especie = especie;
        this.idade = idade;
    }
    Animal.prototype.MostraNome = function () {
        return this.nome;
    };
    Animal.prototype.VerificaIdade = function (idade) {
        if (this.idade >= 0) {
            this.idade = idade;
        }
        else {
            console.log('Valor errado tente novamente');
        }
    };
    return Animal;
}());
var Consulta = /** @class */ (function () {
    function Consulta(data) {
        this.data = data;
    }
    Consulta.prototype.registrarDiagnostico = function (diagnostico) {
        return this.diagnostico = diagnostico;
    };
    Consulta.prototype.getDiagnostico = function () {
        return console.log("Diagnostico final: ".concat(this.diagnostico));
    };
    Consulta.prototype.exibitHistorico = function (animal) {
        console.log("Nome do Animal: ".concat(animal.nome));
        console.log("Esp\u00E9cie do Animal: ".concat(animal.especie));
        console.log("Data do atendimento: ".concat(this.data));
        console.log(this.getDiagnostico());
    };
    return Consulta;
}());
var cachorro = new Animal("Rex", "Cachorro", 5);
var gato = new Animal("Mimi", "Gato", 3);
var consulta1 = new Consulta("26/08/2025");
consulta1.animal = cachorro;
consulta1.registrarDiagnostico("Otite canina");
consulta1.exibitHistorico(cachorro);
var consulta2 = new Consulta("27/08/2025");
consulta2.animal = gato;
consulta2.registrarDiagnostico("Infecção urinária");
consulta2.exibitHistorico(gato);
