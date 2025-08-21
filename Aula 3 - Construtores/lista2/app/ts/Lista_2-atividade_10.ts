class Conversor {
  constructor() {
    // Construtor sem parâmetros
  }

  converter(valor: number): string;
  converter(valor: string): number;
  converter(valor: boolean): string;


  converter(valor: number | string | boolean): string | number {
    if (typeof valor === "number") {
      // number → string
      return valor.toString();
    } 
    else if (typeof valor === "string") {
      // string → number
      const numero = parseFloat(valor);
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
  }
}

const conv = new Conversor();

console.log(conv.converter(123));      // "123" (number → string)
console.log(conv.converter("456.78")); // 456.78 (string → number)
console.log(conv.converter(true));     // "verdadeiro"
