// exercicio 6
var Filme = /** @class */ (function () {
    function Filme() {
    }
    Object.defineProperty(Filme.prototype, "titulo", {
        get: function () {
            return this._titulo;
        },
        set: function (titulo) {
            this._titulo = titulo;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Filme.prototype, "diretor", {
        get: function () {
            return this._diretor;
        },
        set: function (diretor) {
            this._diretor = diretor;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Filme.prototype, "duracao", {
        get: function () {
            return this._duracao;
        },
        set: function (duracao) {
            this._duracao = duracao;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Filme.prototype, "vizualizacao", {
        get: function () {
            return this._vizualizacao;
        },
        set: function (vizualizacao) {
            this._vizualizacao = vizualizacao;
        },
        enumerable: false,
        configurable: true
    });
    Filme.prototype.assistir = function () {
        this._vizualizacao = true;
    };
    return Filme;
}());
var carros = new Filme();
carros.titulo = 'Carros';
carros.diretor = "John Lasseter";
carros.duracao = 120;
carros.vizualizacao = false;
console.log("*********************************");
console.log('Nome: ', carros.titulo);
console.log('Diretor: ', carros.diretor);
console.log('Duração: %d minutos', carros.duracao);
console.log('vizualizado: ', carros.vizualizacao);
console.log("*********************************");
var divertidamente = new Filme();
divertidamente.titulo = 'Divertidamente';
divertidamente.diretor = "Kelsey Mann";
divertidamente.duracao = 81;
divertidamente.vizualizacao = false;
console.log("*********************************");
console.log('Nome: ', divertidamente.titulo);
console.log('Diretor: ', divertidamente.diretor);
console.log('Duração: %d minutos', divertidamente.duracao);
console.log('vizualizado: ', divertidamente.vizualizacao);
console.log("*********************************");
carros._duracao = 150;
divertidamente.assistir();
console.log("*********************************");
console.log('Nome: ', carros.titulo);
console.log('Diretor: ', carros.diretor);
console.log('Duração: %d minutos', carros.duracao);
console.log('vizualizado: ', carros.vizualizacao);
console.log("*********************************");
console.log("*********************************");
console.log('Nome: ', divertidamente.titulo);
console.log('Diretor: ', divertidamente.diretor);
console.log('Duração: %d minutos', divertidamente.duracao);
console.log('vizualizado: ', divertidamente.vizualizacao);
console.log("*********************************");
