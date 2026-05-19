interface Cerchio{
    tipo:"cerchio"
    raggio:number
}
interface Rettangolo{
    tipo:"rettangolo",
    base:number,
    altezza:number
}
interface Quadrato{
    tipo:"quadrato",
    lato:number
}
type Forma = Cerchio|Rettangolo|Quadrato

function calcolaArea(forma:Forma):number{
    switch(forma.tipo){
        case "cerchio":
            return (forma.raggio * forma.raggio) * Math.PI;
        case "rettangolo":
            return (forma.base * forma.altezza);
        case "quadrato":
            return (forma.lato * forma.lato);
        default:
            throw new Error("Forma non supportata");
    }
}

const mioCerchio = { tipo: "cerchio" as const, raggio: 5 };
const mioRettangolo = { tipo: "rettangolo" as const, base: 10, altezza: 20 };
const mioQuadrato = { tipo: "quadrato" as const, lato: 4 };

console.log("Area cerchio:", calcolaArea(mioCerchio)); // Dovrebbe essere ~78.54 (usa Math.PI)
console.log("Area rettangolo:", calcolaArea(mioRettangolo)); // Dovrebbe essere 200
console.log("Area quadrato:", calcolaArea(mioQuadrato)); // Dovrebbe essere 16