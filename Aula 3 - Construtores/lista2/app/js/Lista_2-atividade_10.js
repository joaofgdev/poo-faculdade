var Conversor = /** @class */ (function () {
    function Conversor() {
        // Construtor sem parâmetros
    }
    Conversor.prototype.converter = function (valor) {
        if (typeof valor === "number") {
            // number → string
            return valor.toString();
        }
        else if (typeof valor === "string") {
            // string → number
            var numero = parseFloat(valor);
            if (isNaN(numero)) {
                throw new Error("Não é possível converter para número");
            }
            return numero;
        }
        else if (typeof valor === "boolean") {
            // boolean → string
            return valor ? "verdadeiro" : "falso";
        }
        // Caso não seja nenhum tipo esperado
        throw new Error("Tipo não suportado");
    };
    return Conversor;
}());
var conv = new Conversor();
console.log(conv.converter(123)); // "123" (number → string)
console.log(conv.converter("456.78")); // 456.78 (string → number)
console.log(conv.converter(true)); // "verdadeiro"
