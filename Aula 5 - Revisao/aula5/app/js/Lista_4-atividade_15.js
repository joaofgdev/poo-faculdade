// ---------- Classe Participante ----------
var Participante = /** @class */ (function () {
    function Participante(nome) {
        this.nome = nome;
        this.confirmado = false;
    }
    Participante.prototype.confirmarPresenca = function () {
        if (this.confirmado == false) {
            this.confirmado = true;
            console.log("".concat(this.nome, " confirmou presen\u00E7a!"));
        }
        else {
            console.log("".concat(this.nome, " j\u00E1 tinha confirmado presen\u00E7a."));
        }
    };
    Participante.prototype.isConfirmado = function () {
        return this.confirmado;
    };
    return Participante;
}());
// ---------- Classe Evento ----------
var Evento = /** @class */ (function () {
    function Evento(nome, data) {
        this.nome = nome;
        this.data = data;
        this.participantes = [];
    }
    Evento.prototype.inscreverParticipante = function (participante) {
        var jaInscrito = false;
        for (var i = 0; i < this.participantes.length; i++) {
            if (this.participantes[i].nome === participante.nome) {
                jaInscrito = true;
                break;
            }
        }
        if (jaInscrito) {
            console.log("".concat(participante.nome, " j\u00E1 est\u00E1 inscrito no evento."));
        }
        else {
            this.participantes.push(participante);
            console.log("".concat(participante.nome, " foi inscrito no evento ").concat(this.nome, "."));
        }
    };
    Evento.prototype.gerarRelatorioConfirmados = function () {
        console.log("Relat\u00F3rio de confirmados para o evento \"".concat(this.nome, "\":"));
        for (var i = 0; i < this.participantes.length; i++) {
            if (this.participantes[i].isConfirmado()) {
                console.log("- ".concat(this.participantes[i].nome));
            }
        }
    };
    Evento.prototype.listarParticipantes = function () {
        console.log("Todos os participantes do evento \"".concat(this.nome, "\":"));
        for (var i = 0; i < this.participantes.length; i++) {
            console.log("- ".concat(this.participantes[i].nome));
        }
    };
    return Evento;
}());
var joaoo = new Participante("João");
var mariaa = new Participante("Maria");
var pedroo = new Participante("Pedro");
var aniversario = new Evento("Festa de Aniversário", "30/08/2025");
aniversario.inscreverParticipante(joaoo);
aniversario.inscreverParticipante(mariaa);
aniversario.inscreverParticipante(pedroo);
aniversario.inscreverParticipante(joaoo);
joaoo.confirmarPresenca();
mariaa.confirmarPresenca();
aniversario.listarParticipantes();
aniversario.gerarRelatorioConfirmados();
