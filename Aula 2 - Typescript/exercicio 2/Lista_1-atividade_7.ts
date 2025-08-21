// atividade 7

class Computador{
    _marca: string;
    _ram: number;
    _ligado: boolean;

    get marca(): string{
        return this._marca;
    }
    set marca(marca: string){
        this._marca = marca;
    }

    get ram(): number{
        return this._ram;
    }
    set ram(ram: number){
        this._ram = ram;
    }

    get ligado(): boolean{
        return this._ligado;
    }
    set ligado(ligado: boolean){
        this._ligado = ligado;
    }

    ligar(): void{
        this._ligado = true;
    }


}

let notebook = new Computador();
notebook.marca = "Samsung";
notebook.ram = 8;
notebook.ligado = false

console.log("*************************");
console.log("Marca: ", notebook.marca);
console.log("Memoria Ram: %d gb", notebook.ram);
console.log("LIgado: ", notebook.ligado);
console.log("*************************");

notebook.ram = 24;
notebook.ligar();

console.log("*************************");
console.log("Marca: ", notebook.marca);
console.log("Memoria Ram: %d gb", notebook.ram);
console.log("LIgado: ", notebook.ligado);
console.log("*************************");


