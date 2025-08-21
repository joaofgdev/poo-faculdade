// ========================================
// CLASSE RETÂNGULO (Classe Pai/Base)
// ========================================
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Retangulo = /** @class */ (function () {
    // Construtor com validação
    function Retangulo(largura, altura) {
        // Validação: se largura for <= 0, define como 1
        if (largura <= 0) {
            this.largura = 1;
            console.log("⚠️  Largura inválida! Definida como 1");
        }
        else {
            this.largura = largura;
        }
        // Validação: se altura for <= 0, define como 1
        if (altura <= 0) {
            this.altura = 1;
            console.log("⚠️  Altura inválida! Definida como 1");
        }
        else {
            this.altura = altura;
        }
    }
    // Método público para calcular área
    Retangulo.prototype.calcularArea = function () {
        return this.largura * this.altura;
    };
    // Métodos getters para acessar os valores privados
    Retangulo.prototype.getLargura = function () {
        return this.largura;
    };
    Retangulo.prototype.getAltura = function () {
        return this.altura;
    };
    // Métodos setters com validação
    Retangulo.prototype.setLargura = function (novaLargura) {
        if (novaLargura > 0) {
            this.largura = novaLargura;
        }
        else {
            console.log("⚠️  Largura deve ser maior que 0!");
        }
    };
    Retangulo.prototype.setAltura = function (novaAltura) {
        if (novaAltura > 0) {
            this.altura = novaAltura;
        }
        else {
            console.log("⚠️  Altura deve ser maior que 0!");
        }
    };
    // Método para obter informações do retângulo
    Retangulo.prototype.obterInformacoes = function () {
        return "Ret\u00E2ngulo: ".concat(this.largura, " x ").concat(this.altura, " (\u00C1rea: ").concat(this.calcularArea(), ")");
    };
    return Retangulo;
}());
// ========================================
// CLASSE QUADRADO (Classe Filha/Derivada)
// ========================================
var Quadrado = /** @class */ (function (_super) {
    __extends(Quadrado, _super);
    // Construtor que recebe apenas um lado
    function Quadrado(lado) {
        // Chama o construtor da classe pai (Retangulo)
        // super() SEMPRE deve ser a primeira linha no construtor da classe filha
        var _this = _super.call(this, lado, lado) || this; // Passa o mesmo valor para largura e altura
        console.log("\u2705 Quadrado criado com lado: ".concat(lado > 0 ? lado : 1));
        return _this;
    }
    // Método específico do quadrado para obter o lado
    Quadrado.prototype.getLado = function () {
        // Como é um quadrado, largura = altura = lado
        return this.getLargura();
    };
    // Método para definir um novo lado (mantém formato quadrado)
    Quadrado.prototype.setLado = function (novoLado) {
        if (novoLado > 0) {
            this.setLargura(novoLado);
            this.setAltura(novoLado);
            console.log("\u2705 Lado do quadrado alterado para: ".concat(novoLado));
        }
        else {
            console.log("⚠️  Lado deve ser maior que 0!");
        }
    };
    // Sobrescrevendo o método da classe pai para personalizar
    Quadrado.prototype.obterInformacoes = function () {
        return "Quadrado: lado ".concat(this.getLado(), " (\u00C1rea: ").concat(this.calcularArea(), ")");
    };
    // Método específico do quadrado para calcular perímetro
    Quadrado.prototype.calcularPerimetro = function () {
        return 4 * this.getLado();
    };
    return Quadrado;
}(Retangulo));
// ========================================
// TESTES E DEMONSTRAÇÕES
// ========================================
console.log("🔷 ===== TESTANDO CLASSE RETÂNGULO =====");
// Teste 1: Criando retângulo com valores válidos
console.log("\n📝 Teste 1: Retângulo válido");
var retangulo1 = new Retangulo(5, 3);
console.log(retangulo1.obterInformacoes());
console.log("\u00C1rea calculada: ".concat(retangulo1.calcularArea()));
// Teste 2: Criando retângulo com valores inválidos
console.log("\n📝 Teste 2: Retângulo com valores inválidos");
var retangulo2 = new Retangulo(-2, 0);
console.log(retangulo2.obterInformacoes());
// Teste 3: Modificando dimensões
console.log("\n📝 Teste 3: Modificando dimensões");
retangulo1.setLargura(10);
retangulo1.setAltura(8);
console.log(retangulo1.obterInformacoes());
console.log("\n Teste 4: Tentando valores inválidos");
retangulo1.setLargura(-5);
retangulo1.setAltura(0);
console.log("\n🔶 ===== TESTANDO CLASSE QUADRADO =====");
console.log("\n Teste 5: Quadrado válido");
var quadrado1 = new Quadrado(4);
console.log(quadrado1.obterInformacoes());
console.log("Per\u00EDmetro: ".concat(quadrado1.calcularPerimetro()));
console.log("\n📝 Teste 6: Quadrado com valor inválido");
var quadrado2 = new Quadrado(-3);
console.log(quadrado2.obterInformacoes());
console.log("\n📝 Teste 7: Modificando lado do quadrado");
quadrado1.setLado(6);
console.log(quadrado1.obterInformacoes());
console.log("Novo per\u00EDmetro: ".concat(quadrado1.calcularPerimetro()));
console.log("\n📝 Teste 8: Comparando áreas");
var retangulo3 = new Retangulo(6, 4);
var quadrado3 = new Quadrado(5);
console.log("".concat(retangulo3.obterInformacoes()));
console.log("".concat(quadrado3.obterInformacoes()));
if (retangulo3.calcularArea() > quadrado3.calcularArea()) {
    console.log("🏆 O retângulo tem maior área!");
}
else if (quadrado3.calcularArea() > retangulo3.calcularArea()) {
    console.log("🏆 O quadrado tem maior área!");
}
else {
    console.log("🤝 Ambos têm a mesma área!");
}
console.log("\n📝 Teste 9: Demonstrando herança");
var formas = [
    new Retangulo(3, 7),
    new Quadrado(5),
    new Retangulo(2, 9),
    new Quadrado(3)
];
console.log("Todas as formas e suas áreas:");
formas.forEach(function (forma, index) {
    console.log("".concat(index + 1, ". ").concat(forma.obterInformacoes()));
});
// Calculando área total
var areaTotal = formas.reduce(function (total, forma) { return total + forma.calcularArea(); }, 0);
console.log("\n \u00C1rea total de todas as formas: ".concat(areaTotal));
console.log("\n ===== DEMONSTRAÇÃO CONCLUÍDA! =====");
console.log("\n ===== EXEMPLO EXTRA: SISTEMA DE DESENHO =====");
var SistemaDesenho = /** @class */ (function () {
    function SistemaDesenho() {
        this.formas = [];
    }
    SistemaDesenho.prototype.adicionarForma = function (forma) {
        this.formas.push(forma);
        console.log("Forma adicionada: ".concat(forma.obterInformacoes()));
    };
    SistemaDesenho.prototype.calcularAreaTotal = function () {
        return this.formas.reduce(function (total, forma) { return total + forma.calcularArea(); }, 0);
    };
    SistemaDesenho.prototype.listarFormas = function () {
        console.log("\n Lista de todas as formas:");
        this.formas.forEach(function (forma, index) {
            console.log("   ".concat(index + 1, ". ").concat(forma.obterInformacoes()));
        });
        console.log("\u00C1rea total: ".concat(this.calcularAreaTotal()));
    };
    SistemaDesenho.prototype.encontrarMaiorArea = function () {
        if (this.formas.length === 0)
            return null;
        return this.formas.reduce(function (maior, atual) {
            return atual.calcularArea() > maior.calcularArea() ? atual : maior;
        });
    };
    return SistemaDesenho;
}());
var sistema = new SistemaDesenho();
sistema.adicionarForma(new Retangulo(5, 4));
sistema.adicionarForma(new Quadrado(6));
sistema.adicionarForma(new Retangulo(3, 8));
sistema.adicionarForma(new Quadrado(4));
sistema.listarFormas();
var maiorForma = sistema.encontrarMaiorArea();
if (maiorForma) {
    console.log("\n Forma com maior \u00E1rea: ".concat(maiorForma.obterInformacoes()));
}
