// ========================================
// CLASSE RETÂNGULO (Classe Pai/Base)
// ========================================

class Retangulo {
    // Atributos privados - só a própria classe pode acessar
    private largura: number;
    private altura: number;
    
    // Construtor com validação
    constructor(largura: number, altura: number) {
        // Validação: se largura for <= 0, define como 1
        if (largura <= 0) {
            this.largura = 1;
            console.log("⚠️  Largura inválida! Definida como 1");
        } else {
            this.largura = largura;
        }
        
        // Validação: se altura for <= 0, define como 1
        if (altura <= 0) {
            this.altura = 1;
            console.log("⚠️  Altura inválida! Definida como 1");
        } else {
            this.altura = altura;
        }
    }
    
    // Método público para calcular área
    public calcularArea(): number {
        return this.largura * this.altura;
    }
    
    // Métodos getters para acessar os valores privados
    public getLargura(): number {
        return this.largura;
    }
    
    public getAltura(): number {
        return this.altura;
    }
    
    // Métodos setters com validação
    public setLargura(novaLargura: number): void {
        if (novaLargura > 0) {
            this.largura = novaLargura;
        } else {
            console.log("⚠️  Largura deve ser maior que 0!");
        }
    }
    
    public setAltura(novaAltura: number): void {
        if (novaAltura > 0) {
            this.altura = novaAltura;
        } else {
            console.log("⚠️  Altura deve ser maior que 0!");
        }
    }
    
    // Método para obter informações do retângulo
    public obterInformacoes(): string {
        return `Retângulo: ${this.largura} x ${this.altura} (Área: ${this.calcularArea()})`;
    }
}

// ========================================
// CLASSE QUADRADO (Classe Filha/Derivada)
// ========================================

class Quadrado extends Retangulo {
    
    // Construtor que recebe apenas um lado
    constructor(lado: number) {
        // Chama o construtor da classe pai (Retangulo)
        // super() SEMPRE deve ser a primeira linha no construtor da classe filha
        super(lado, lado); // Passa o mesmo valor para largura e altura
        
        console.log(`✅ Quadrado criado com lado: ${lado > 0 ? lado : 1}`);
    }
    
    // Método específico do quadrado para obter o lado
    public getLado(): number {
        // Como é um quadrado, largura = altura = lado
        return this.getLargura();
    }
    
    // Método para definir um novo lado (mantém formato quadrado)
    public setLado(novoLado: number): void {
        if (novoLado > 0) {
            this.setLargura(novoLado);
            this.setAltura(novoLado);
            console.log(`✅ Lado do quadrado alterado para: ${novoLado}`);
        } else {
            console.log("⚠️  Lado deve ser maior que 0!");
        }
    }
    
    // Sobrescrevendo o método da classe pai para personalizar
    public obterInformacoes(): string {
        return `Quadrado: lado ${this.getLado()} (Área: ${this.calcularArea()})`;
    }
    
    // Método específico do quadrado para calcular perímetro
    public calcularPerimetro(): number {
        return 4 * this.getLado();
    }
}

// ========================================
// TESTES E DEMONSTRAÇÕES
// ========================================

console.log("🔷 ===== TESTANDO CLASSE RETÂNGULO =====");

// Teste 1: Criando retângulo com valores válidos
console.log("\n📝 Teste 1: Retângulo válido");
let retangulo1 = new Retangulo(5, 3);
console.log(retangulo1.obterInformacoes());
console.log(`Área calculada: ${retangulo1.calcularArea()}`);

// Teste 2: Criando retângulo com valores inválidos
console.log("\n📝 Teste 2: Retângulo com valores inválidos");
let retangulo2 = new Retangulo(-2, 0);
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
let quadrado1 = new Quadrado(4);
console.log(quadrado1.obterInformacoes());
console.log(`Perímetro: ${quadrado1.calcularPerimetro()}`);


console.log("\n📝 Teste 6: Quadrado com valor inválido");
let quadrado2 = new Quadrado(-3);
console.log(quadrado2.obterInformacoes());

console.log("\n📝 Teste 7: Modificando lado do quadrado");
quadrado1.setLado(6);
console.log(quadrado1.obterInformacoes());
console.log(`Novo perímetro: ${quadrado1.calcularPerimetro()}`);


console.log("\n📝 Teste 8: Comparando áreas");
let retangulo3 = new Retangulo(6, 4);
let quadrado3 = new Quadrado(5);

console.log(`${retangulo3.obterInformacoes()}`);
console.log(`${quadrado3.obterInformacoes()}`);

if (retangulo3.calcularArea() > quadrado3.calcularArea()) {
    console.log("🏆 O retângulo tem maior área!");
} else if (quadrado3.calcularArea() > retangulo3.calcularArea()) {
    console.log("🏆 O quadrado tem maior área!");
} else {
    console.log("🤝 Ambos têm a mesma área!");
}


console.log("\n📝 Teste 9: Demonstrando herança");
let formas: Retangulo[] = [
    new Retangulo(3, 7),
    new Quadrado(5),
    new Retangulo(2, 9),
    new Quadrado(3)
];

console.log("Todas as formas e suas áreas:");
formas.forEach((forma, index) => {
    console.log(`${index + 1}. ${forma.obterInformacoes()}`);
});

// Calculando área total
let areaTotal = formas.reduce((total, forma) => total + forma.calcularArea(), 0);
console.log(`\n Área total de todas as formas: ${areaTotal}`);

console.log("\n ===== DEMONSTRAÇÃO CONCLUÍDA! =====");


console.log("\n ===== EXEMPLO EXTRA: SISTEMA DE DESENHO =====");

class SistemaDesenho {
    private formas: Retangulo[] = [];
    
    public adicionarForma(forma: Retangulo): void {
        this.formas.push(forma);
        console.log(`Forma adicionada: ${forma.obterInformacoes()}`);
    }
    
    public calcularAreaTotal(): number {
        return this.formas.reduce((total, forma) => total + forma.calcularArea(), 0);
    }
    
    public listarFormas(): void {
        console.log("\n Lista de todas as formas:");
        this.formas.forEach((forma, index) => {
            console.log(`   ${index + 1}. ${forma.obterInformacoes()}`);
        });
        console.log(`Área total: ${this.calcularAreaTotal()}`);
    }
    
    public encontrarMaiorArea(): Retangulo | null {
        if (this.formas.length === 0) return null;
        
        return this.formas.reduce((maior, atual) => 
            atual.calcularArea() > maior.calcularArea() ? atual : maior
        );
    }
}


let sistema = new SistemaDesenho();

sistema.adicionarForma(new Retangulo(5, 4));
sistema.adicionarForma(new Quadrado(6));
sistema.adicionarForma(new Retangulo(3, 8));
sistema.adicionarForma(new Quadrado(4));

sistema.listarFormas();

let maiorForma = sistema.encontrarMaiorArea();
if (maiorForma) {
    console.log(`\n Forma com maior área: ${maiorForma.obterInformacoes()}`);
}