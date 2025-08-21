"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Telefone = exports.Mouse = exports.Cadeira = void 0;
//Atividade 1 - Considerando o conteúdo visto até agora, escolha 3 classes quaisquer, decida quais atributos e
//métodos seriam mais convenientes para serem declarados como privados e quais poderiam ser públicos.
//classe cadeira
var Cadeira = /** @class */ (function () {
    function Cadeira(marca, modelo, cor, estofado) {
        this.marca = marca;
        this.modelo = modelo;
        this.cor = cor;
        this.estofado = estofado;
    }
    //metodo sentar na cadeira
    Cadeira.prototype.sentar = function () {
        console.log("alguem sentou");
    };
    return Cadeira;
}());
exports.Cadeira = Cadeira;
//classe Mouse
var Mouse = /** @class */ (function () {
    function Mouse(conexao, dpi, numero_botoes, tipo_sensor) {
        this.conexao = conexao;
        this.dpi = dpi;
        this.numero_botoes = numero_botoes;
        this.tipo_sensor = tipo_sensor;
    }
    //metodo conectar
    Mouse.prototype.conectar = function () {
        console.log("conectado");
    };
    return Mouse;
}());
exports.Mouse = Mouse;
//classe telefone
var Telefone = /** @class */ (function () {
    function Telefone(marca, modelo, Gb, senha) {
        if (senha === void 0) { senha = 1234; }
        this.marca = marca;
        this.modelo = modelo;
        this.Gb = Gb;
        this.senha = senha;
    }
    //metodo ligar
    Telefone.prototype.ligar = function () {
        console.log("ligando");
    };
    return Telefone;
}());
exports.Telefone = Telefone;
