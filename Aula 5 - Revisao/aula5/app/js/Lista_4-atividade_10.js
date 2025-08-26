var Tarefa = /** @class */ (function () {
    function Tarefa(descricao) {
        this.descricao = descricao;
        this.concluida = false;
    }
    Tarefa.prototype.getDescricao = function () {
        return this.descricao;
    };
    Tarefa.prototype.getConcluida = function () {
        return this.concluida;
    };
    Tarefa.prototype.MarcarConcluida = function () {
        if (this.concluida == false) {
            this.concluida = true;
            console.log('Tarefa concluida!');
        }
        else {
            console.log('Esta tarefa ja foi concluida');
        }
    };
    Tarefa.prototype.isConcluida = function () {
        if (this.concluida == true) {
            console.log('Tarefa Concluida');
        }
        else {
            console.log('Esta tarefa não esta concluida');
        }
    };
    return Tarefa;
}());
var Projeto = /** @class */ (function () {
    function Projeto() {
        this.tarefas = [];
    }
    Projeto.prototype.addTarefa = function (tarefa) {
        return this.tarefas.push(tarefa);
    };
    Projeto.prototype.contarTarefasConcluidas = function () {
        var contador = 0;
        for (var i = 0; i < this.tarefas.length; i++) {
            if (this.tarefas[i].getConcluida()) {
                contador++;
            }
            return contador;
        }
    };
    return Projeto;
}());
var projeto = new Projeto();
var t1 = new Tarefa("Estudar TypeScript");
var t2 = new Tarefa("Ler artigo de programação");
var t3 = new Tarefa("Fazer exercícios");
projeto.addTarefa(t1);
projeto.addTarefa(t2);
projeto.addTarefa(t3);
t1.MarcarConcluida();
t3.MarcarConcluida();
