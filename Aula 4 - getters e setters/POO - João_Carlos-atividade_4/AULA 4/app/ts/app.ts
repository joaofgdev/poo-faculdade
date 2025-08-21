//ATIVIDADE 1 
//cadeira
import { Cadeira } from "./atividade_1";

let c = new Cadeira("kess", "poltrona", "preto", "sim");
console.log("==Cadeira==");
console.log("marca: " + c.marca, "\nmodelo: " + c.modelo, "\ncor:" + c.cor, "\nestofado? " + c.estofado );
//mouse
import { Mouse } from "./atividade_1";

let m = new Mouse("USB", 2000, 2, "óptico" );
console.log("\n==mouse==");
console.log("Conexão: " + m.conexao, "\nDPI: ", + m.dpi, "\nNúmero de botões: " + m.numero_botoes, 
    "\nSensor: " + m.tipo_sensor);
//telefone
import { Telefone } from "./atividade_1";

let cell = new Telefone("sansung", "galaxy A2", 4);
console.log("\n==telefone==");
console.log("marca: " + cell.marca, "\nmodelo: " + cell.modelo, "\nGB: " + cell.Gb);
console.log(cell.ligar());


