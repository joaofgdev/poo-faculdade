var Moto = /** @class */ (function () {
    function Moto(placa, modelo) {
        this.placa = placa;
        this.modelo = modelo;
        this.disponivel = true;
    }
    Moto.prototype.alugar = function () {
        if (this.disponivel == true) {
            this.disponivel = false;
            console.log('Moto Alugada');
        }
        else {
            console.log('ops!, essa moto ja esta alugada no momento tente novamente mais tarde...');
        }
    };
    Moto.prototype.devolver = function () {
        if (this.disponivel == false) {
            this.disponivel = true;
            console.log('Moto devolvida');
        }
        else {
            console.log('ops!, essa moto ainda esta disponivel para locação...');
        }
    };
    return Moto;
}());
var Entregador = /** @class */ (function () {
    function Entregador(nome) {
        this.nome = nome;
    }
    Entregador.prototype.alugarMoto = function (moto) {
        if (moto.disponivel == true) {
            moto.alugar();
        }
        else {
            console.log('Moto indisponivel no momento');
        }
    };
    Entregador.prototype.devolverMoto = function (moto) {
        if (this.motoAlugada != null) {
            this.motoAlugada.devolver();
            this.motoAlugada = null;
        }
        else {
            console.log('Entregador não tem moto para devolver');
        }
    };
    return Entregador;
}());
var moto1 = new Moto("ABC-1234", "Honda CG 160");
var moto2 = new Moto("XYZ-5678", "Yamaha Factor");
var entregador1 = new Entregador("João");
var entregador2 = new Entregador("Maria");
entregador1.alugarMoto(moto1);
entregador2.alugarMoto(moto1);
entregador1.devolverMoto(moto1);
entregador2.alugarMoto(moto1);
