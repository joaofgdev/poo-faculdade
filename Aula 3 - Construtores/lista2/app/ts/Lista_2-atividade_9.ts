
class Animal {
  especie: string; 
  constructor(especie: string) {
    this.especie = especie;
  }
}

class Cachorro extends Animal {
  raca: string; 
  constructor(especie: string, raca: string) {

    super(especie);

    this.raca = raca;
  }

  latir(): string {
    return "Au au!";
  }
}


const meuCachorro = new Cachorro("Canis lupus familiaris", "Golden Retriever");

console.log("Espécie:", meuCachorro.especie);
console.log("Raça:", meuCachorro.raca);
console.log("Som:", meuCachorro.latir());