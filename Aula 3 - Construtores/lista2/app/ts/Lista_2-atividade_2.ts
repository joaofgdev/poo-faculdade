class Retangulo{
    largura: number;
    altura: number;

    constructor(largura: number, altura: number){
        this.largura = largura;
        this.altura = altura;
    }

    calcularArea(){
        console.log(this.altura);
        console.log(this.largura);
    }
}

let triangulo = new Retangulo(5, 10);
triangulo.calcularArea();