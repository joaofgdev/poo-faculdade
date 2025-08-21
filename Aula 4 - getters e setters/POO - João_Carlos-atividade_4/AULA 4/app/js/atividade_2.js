//ATIVIDADE 2: CRIAR CLASSE ESTUDANTE
var Estudante = /** @class */ (function () {
    function Estudante(Id, nome, creditos) {
        this.Id = Id;
        this.nome = nome;
        // Chamada do setter para garantir a validação
        this.creditos = creditos;
    }
    Object.defineProperty(Estudante.prototype, "creditos", {
        //usei get e set para validar creditos
        get: function () {
            return this._creditos;
        },
        set: function (creditos) {
            if (creditos > 0) {
                this._creditos = creditos;
            }
            else {
                console.log("Créditos inválidos. O valor padrão 1 será usado.");
                this._creditos = 1;
            }
        },
        enumerable: false,
        configurable: true
    });
    //metodo acesso
    Estudante.prototype.acesso = function () {
        if (this.creditos > 0) {
            console.log("Acesso permitido.");
        }
        else {
            console.log("Foi lhe acrescentado um crédito.");
        }
    };
    return Estudante;
}());
var alunoFabio = new Estudante(1, "Fábio", 0);
alunoFabio.acesso();
console.log("ID: " + alunoFabio.Id, "\nNome: " + alunoFabio.nome, "\nCreditos: " + alunoFabio.creditos);
