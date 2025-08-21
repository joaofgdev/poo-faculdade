//Atividade 1 - Considerando o conteúdo visto até agora, escolha 3 classes quaisquer, decida quais atributos e
//métodos seriam mais convenientes para serem declarados como privados e quais poderiam ser públicos.
//classe cadeira
export class Cadeira {
    
    constructor(
        public marca: string,  
        public modelo: string, 
        public cor: string,
        public  estofado: string) {
       
    }
//metodo sentar na cadeira
    public sentar() {
        console.log("alguem sentou");
    }
}

//classe Mouse
export class Mouse {
    
    constructor(
        public conexao: string, 
        public dpi: number, 
        public numero_botoes: number, 
        public tipo_sensor: string) {
        
    }
//metodo conectar
    public conectar(){
        console.log("conectado")
    }
}
//classe telefone
export class Telefone {

    constructor(
        readonly marca: string,
        public modelo: string,
        public Gb: number,
        private senha: number = 1234
    ){}
    //metodo ligar
    public ligar() {
        console.log("ligando")
    }
}

