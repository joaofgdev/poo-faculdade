class Moto {
    placa: string;
    modelo: string;
    disponivel: boolean;

    constructor(placa: string, modelo: string){
        this.placa = placa;
        this.modelo = modelo;
        this.disponivel = true;
    }

    alugar(): void{
        if(this.disponivel == true){
            this.disponivel = false;
            console.log('Moto Alugada')
        }
        else{
            console.log('ops!, essa moto ja esta alugada no momento tente novamente mais tarde...')
        }
    }

    devolver(): void{
        if(this.disponivel == false){
            this.disponivel = true;
            console.log('Moto devolvida')
        }else{
            console.log('ops!, essa moto ainda esta disponivel para locação...')            
        }
    }
}

class Entregador{
    nome: string;
    motoAlugada: Moto;

    constructor(nome: string){
        this.nome = nome;
    }

    alugarMoto(moto: Moto): void{
        if(moto.disponivel == true){
            moto.alugar()
        }
        else{
            console.log('Moto indisponivel no momento');
        }
    }

    devolverMoto(moto: Moto):void {
        if(this.motoAlugada  != null){
            this.motoAlugada.devolver()
            this.motoAlugada = null
        }else {
            console.log('Entregador não tem moto para devolver')
        }
    }
}

const moto1 = new Moto("ABC-1234", "Honda CG 160");
const moto2 = new Moto("XYZ-5678", "Yamaha Factor");
const entregador1 = new Entregador("João");
const entregador2 = new Entregador("Maria");
entregador1.alugarMoto(moto1);
entregador2.alugarMoto(moto1);
entregador1.devolverMoto(moto1);
entregador2.alugarMoto(moto1);