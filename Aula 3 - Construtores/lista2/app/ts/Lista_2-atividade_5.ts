class Calculadora{
    public somar(a: number, b: number): number;
    public somar(a: string, b:string): string;
    
    public somar(a: any, b:any): any{
        return a + b;
    }
}

let um = new Calculadora();

console.log(um.somar(2,3));
console.log(um.somar('hello', 'word'));

