var Paciente = /** @class */ (function () {
    function Paciente(nome, idade) {
        this.nome = nome;
        this.idade = idade;
        this.sintomas = [];
    }
    Paciente.prototype.getSintomas = function () {
        return this.sintomas;
    };
    Paciente.prototype.adicionarSintomas = function (novosSintomas) {
        for (var i = 0; i < novosSintomas.length; i++) {
            var sintoma = novosSintomas[i];
            if (typeof sintoma === "string") {
                this.sintomas.push(sintoma);
                console.log("Sintoma adicionado: \"".concat(sintoma, "\""));
            }
            else {
                console.log("Valor inv\u00E1lido ignorado: \"".concat(sintoma, "\" n\u00E3o \u00E9 uma string v\u00E1lida."));
            }
        }
    };
    return Paciente;
}());
var paciente01 = new Paciente('João Carlos', 18);
paciente01.adicionarSintomas(['dor de cabeça', 'febre', 'vomito']);
console.log("Sintomas finais do paciente ".concat(paciente01.nome, ":"));
console.log(paciente01.getSintomas());
