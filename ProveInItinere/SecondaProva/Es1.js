// Funzione per convertire il numero n nella base b
// Restituisco un array per semplicita', si potrebbe
// sicuramente farlo convertire in una stringa
function convertBase(n, b){
    let result = [];
    // come anche spiegato a lezione
    // divido il numero n per la base b finche non diventa 0 o minore di 0
    // e aggiungo all'arrray di risultato il resto della divisione tra n e la base
    while (n>0){
        let resto = n%b;
        result.unshift(resto);
        n = Math.floor(n/b);
    }
    return result;
}
// funzione per verificare se un numero e' Repdigit, sostanzialmente
// mi scorro l'array che ottengo con convertBase e verifico che tutti gli
// elementi siano uguali
function isRepdigit(A){
    for (let i = 1; i < A.length; i++){
        if (A[i] != A[i-1]){
            return false;
        }
    }
    return true;
}

function sommaRepdigit(A,b){
    let result = 0;
    // mi scorro l'array A lo converto nella base data come parametro
    // e verifico che e' Repdigit, se lo e' allora sommo il numero in base
    // 10 e poi restituisco il totale alla fine
    for (let i = 0; i < A.length; i++){
        let convertedNumber = convertBase(A[i], b);
        if (isRepdigit(convertedNumber)){
            result += A[i];
        }
    }
    return result;
}

console.log(sommaRepdigit([26,40,15,13], 3));
console.log(sommaRepdigit([7,10,15], 2));
console.log(sommaRepdigit([5,12,18], 5));
