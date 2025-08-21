// exercio 1 
var Aluno = /** @class */ (function () {
    function Aluno() {
    }
    Object.defineProperty(Aluno.prototype, "nome", {
        get: function () {
            return this._nome;
        },
        set: function (nome) {
            this._nome = nome;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Aluno.prototype, "matricula", {
        get: function () {
            return this._matricula;
        },
        set: function (matricula) {
            this._matricula = matricula;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Aluno.prototype, "notaMedia", {
        get: function () {
            return this._notaMedia;
        },
        set: function (notaMedia) {
            this._notaMedia = notaMedia;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Aluno.prototype, "disciplinas", {
        get: function () {
            return this._disciplinas;
        },
        set: function (disciplinas) {
            this._disciplinas = disciplinas;
        },
        enumerable: false,
        configurable: true
    });
    return Aluno;
}());
var aluno_1 = new Aluno();
aluno_1._nome = "João Carlos Fagundez";
aluno_1._matricula = 12345;
aluno_1._notaMedia = 100;
aluno_1.disciplinas = "Orientaçao a objetos";
console.log('************************************');
console.log('Nome do aluno:', aluno_1._nome);
console.log('Numero da matricula: %d', aluno_1._matricula);
console.log('Nota Media: %d', aluno_1._notaMedia);
console.log('Disciplina:', aluno_1._disciplinas);
console.log('************************************');
console.log('**** Aluno alterado ****');
aluno_1._nome = "Pedro Roberto";
aluno_1._matricula = 4321;
aluno_1.notaMedia = 89;
aluno_1._disciplinas = "Banco de dados";
console.log('Nome do aluno:', aluno_1._nome);
console.log('Numero da matricula: %d', aluno_1._matricula);
console.log('Nota Media: %d', aluno_1._notaMedia);
console.log('Disciplina:', aluno_1._disciplinas);
console.log('************************************');
