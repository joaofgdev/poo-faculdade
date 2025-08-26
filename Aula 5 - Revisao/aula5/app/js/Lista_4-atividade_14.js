var Carteira = /** @class */ (function () {
    function Carteira() {
        this.saldo = 0;
        this.investimentos = [];
    }
    Carteira.prototype.getSaldo = function () {
        return this.saldo;
    };
    Carteira.prototype.getInvestimentos = function () {
        return this.investimentos;
    };
    Carteira.prototype.adicionarSaldo = function (valor) {
        if (valor > 0) {
            this.saldo += valor;
            console.log("Saldo adicionado: R$ ".concat(valor, ". Saldo atual: R$ ").concat(this.saldo));
        }
        else {
            console.log("Valor inválido. O valor deve ser maior que zero.");
        }
    };
    Carteira.prototype.removerSaldo = function (valor) {
        if (valor > 0 && valor <= this.saldo) {
            this.saldo -= valor;
            console.log("Saldo removido: R$ ".concat(valor, ". Saldo atual: R$ ").concat(this.saldo));
        }
        else {
            console.log("Valor inválido ou saldo insuficiente.");
        }
    };
    return Carteira;
}());
var Transacao = /** @class */ (function () {
    function Transacao() {
    }
    Transacao.prototype.comprar = function (ativo, valor, carteira) {
        if (valor > 0 && valor <= carteira.getSaldo()) {
            carteira.removerSaldo(valor);
            var investimentos = carteira.getInvestimentos();
            var encontrou = false;
            for (var i = 0; i < investimentos.length; i++) {
                if (investimentos[i][0] === ativo) {
                    investimentos[i][1] += valor;
                    encontrou = true;
                    break;
                }
            }
            if (!encontrou) {
                investimentos.push([ativo, valor]);
            }
            console.log("Compra realizada com sucesso");
        }
        else {
            console.log("Saldo insuficiente");
        }
    };
    Transacao.prototype.vender = function (ativo, valor, carteira) {
        var investimentos = carteira.getInvestimentos();
        var investimentoExistente = null;
        for (var i = 0; i < investimentos.length; i++) {
            if (investimentos[i][0] === ativo) {
                investimentoExistente = investimentos[i];
                break;
            }
        }
        if (investimentoExistente && valor > 0 && valor <= investimentoExistente[1]) {
            investimentoExistente[1] -= valor;
            carteira.adicionarSaldo(valor);
            console.log("Venda realizada com sucesso");
        }
        else {
            console.log("Investimento insuficiente para venda");
        }
    };
    return Transacao;
}());
var minhaCarteira = new Carteira();
minhaCarteira.adicionarSaldo(10000);
var transacao = new Transacao();
transacao.comprar("Ação XYZ", 2000, minhaCarteira);
transacao.comprar("Ação ABC", 3000, minhaCarteira);
transacao.comprar("Ação DEF", 6000, minhaCarteira);
transacao.vender("Ação XYZ", 500, minhaCarteira);
transacao.vender("Ação ABC", 4000, minhaCarteira);
console.log("Saldo final:", minhaCarteira.getSaldo());
console.log("Investimentos finais:", minhaCarteira.getInvestimentos());
