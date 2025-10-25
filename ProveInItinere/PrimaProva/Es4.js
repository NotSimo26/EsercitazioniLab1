function prodottoMigliore(a, p){
    let maxAvg = 0; // va bene a 0 tanto le valutazioni possono essere solo > di 0
    let bestProduct = undefined;
    for (let i = 0; i < a.length; i++){
        // verifico che effettivamente ce la chiave p nell'oggetto a[i], e verifico che dentro ci sia
        // un oggetto dentro (un array e' considerato come oggetto), che sarebbero le valutazioni.
        // faccio questa verifica per evitare che nel caso in cui p sia "nome" non dia errori
        if (a[i][p] && typeof a[i][p] === "object"){
            let sum = 0;
            let j = 0
            for (j ; j < a[i][p].length; j++){
                sum += a[i][p][j];
            }
            let avg = sum / j;
            // verifico la media
            if (avg > maxAvg){
                maxAvg = avg;
                bestProduct = a[i].nome;
            }else if (avg == maxAvg){
                // verifico se il nome del miglior prodotto attuale e' alfabeticamente maggiore, va bene solo il maggiore
                // perche consideriamo che non ci possano essere 2 prodotti diversi con lo stesso nome
                if (bestProduct > a[i].nome){
                    bestProduct = a[i].nome;
                }
            }
        }
    }
    return bestProduct;
}

// prodotto 1 e prodotto 2 hanno la stessa media (qualita) ma 1 e' alfabeticamente minore di 2 nella tabella ascii
let a = [{nome: "Prodotto1", qualita: [3,4,5], prezzo: [2,3,3,1,2,6,1], design: [7,8,15], spedizione: [6,7,8,8]},
            {nome: "Prodotto2", qualita: [3,4,5], design: [7,8,15], imballaggio: [10.14]},
                {nome: "Prodotto3", prezzo: [9], imballaggio: [4,5,5,4,7,4], comoditaUso: [5,6,6,5,5]}];

console.log(prodottoMigliore(a, "qualita"));
console.log(prodottoMigliore(a, "QualcosaACaso"));