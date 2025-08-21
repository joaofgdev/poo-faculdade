"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//ATIVIDADE 1 
//cadeira
var atividade_1_1 = require("./atividade_1");
var c = new atividade_1_1.Cadeira("kess", "poltrona", "preto", "sim");
console.log("==Cadeira==");
console.log("marca: " + c.marca, "\nmodelo: " + c.modelo, "\ncor:" + c.cor, "\nestofado? " + c.estofado);
//mouse
var atividade_1_2 = require("./atividade_1");
var m = new atividade_1_2.Mouse("USB", 2000, 2, "óptico");
console.log("\n==mouse==");
console.log("Conexão: " + m.conexao, "\nDPI: ", +m.dpi, "\nNúmero de botões: " + m.numero_botoes, "\nSensor: " + m.tipo_sensor);
//telefone
var atividade_1_3 = require("./atividade_1");
var cell = new atividade_1_3.Telefone("sansung", "galaxy A2", 4);
console.log("\n==telefone==");
console.log("marca: " + cell.marca, "\nmodelo: " + cell.modelo, "\nGB: " + cell.Gb);
console.log(cell.ligar());
