// exercicio 5
var Telefone = /** @class */ (function () {
    function Telefone() {
    }
    Object.defineProperty(Telefone.prototype, "marca", {
        get: function () {
            return this._marca;
        },
        set: function (marca) {
            this._marca = marca;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Telefone.prototype, "modelo", {
        get: function () {
            return this._modelo;
        },
        set: function (modelo) {
            this._modelo = modelo;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Telefone.prototype, "bateria", {
        get: function () {
            return this._bateria;
        },
        set: function (bateria) {
            this._bateria = bateria;
        },
        enumerable: false,
        configurable: true
    });
    Telefone.prototype.carregar = function () {
        this._bateria = 100;
    };
    Telefone.prototype.usarOTelefone = function () {
        this._bateria -= 10;
    };
    return Telefone;
}());
var celular = new Telefone();
celular._marca = "samsung";
celular._modelo = 'A54';
celular._bateria = 60;
console.log('*****************************');
console.log('Modelo do celular: ', celular._modelo);
console.log('Marca do celular: ', celular._marca);
console.log('Status da bateria: %d %', celular._bateria);
console.log('*****************************');
celular._modelo = "S25";
celular.carregar();
console.log('*****************************');
console.log('Modelo do celular: ', celular._modelo);
console.log('Marca do celular: ', celular._marca);
console.log('Status da bateria: %d %', celular._bateria);
console.log('*****************************');
