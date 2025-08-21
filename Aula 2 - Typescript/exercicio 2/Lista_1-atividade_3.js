// atividade 3 
var Banco = /** @class */ (function () {
    function Banco() {
    }
    Object.defineProperty(Banco.prototype, "numeroDeConta", {
        get: function () {
            return this._numeroDeConta;
        },
        set: function (numeroDeConta) {
            this._numeroDeConta = numeroDeConta;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Banco.prototype, "saldo", {
        get: function () {
            return this._saldo;
        },
        set: function (saldo) {
            this._saldo = saldo;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Banco.prototype, "titular", {
        get: function () {
            return this._titular;
        },
        set: function (titular) {
            this._titular = titular;
        },
        enumerable: false,
        configurable: true
    });
    Banco.prototype.deposito = function () {
        this._saldo += 100;
    };
    return Banco;
}());
var cliente = new Banco();
cliente._titular = "João Carlos Fagundez";
cliente._saldo = 250;
cliente._numeroDeConta = 5045;
console.log("**********************************");
console.log("*** Sistema do Banco ***");
console.log("Nome do cliente: ", cliente._titular);
console.log("Saldo Disponivel: %d", cliente._saldo);
console.log('Numero de conta: %d', cliente._numeroDeConta);
console.log("**********************************");
cliente.deposito();
console.log("*** Depositando... ***");
console.log("**********************************");
console.log("*** Sistema do Banco ***");
console.log("Nome do cliente: ", cliente._titular);
console.log("Saldo Disponivel: %d", cliente._saldo);
console.log('Numero de conta: %d', cliente._numeroDeConta);
console.log("**********************************");
