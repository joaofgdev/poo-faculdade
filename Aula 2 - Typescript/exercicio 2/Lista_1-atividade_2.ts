// exercicio 2 

class Animal{
    _especie: string;
    _idade: number;
    _peso: number;

    get especie(): string{
        return this._especie;
    }
    set especie(especie: string){
        this._especie = especie
    }

    get idade(): number{
        return this._idade;
    }
    set idade(idade: number){
        this._idade = idade;
    }

    get peso(): number{
        return this._peso;
    }
    set peso(peso: number){
        this._peso = peso;
    }

    alimentar(): void {
        this.peso += 10;
    }
}

let cavalo = new Animal();
cavalo._especie = "Cavalo";
cavalo._idade = 12;
cavalo.peso = 120;

console.log("*************************************");
console.log("Especie do Animal: ", cavalo._especie);
console.log("Idade do Animal: %d", cavalo._idade);
console.log("Peso do Animal: %d", cavalo._peso);
console.log("*************************************");

cavalo._idade = 13;
cavalo.alimentar() ;
console.log("*************************************");
console.log("Especie do Animal: ", cavalo._especie);
console.log("Idade do Animal: %d", cavalo._idade);
console.log("Peso do Animal: %d kg", cavalo._peso);
console.log("*************************************");