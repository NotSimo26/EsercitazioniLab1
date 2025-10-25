function distanzaEuclidea(a, b){
    //semplice formula data nel testo dell'esercizio
    return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2) 
        + Math.pow(a.z - b.z, 2));
}
function dronePiuVicino(a, p, epsilon){
    let closestDist = Infinity; // inizializzo con infinity perche cosi qualsiasi distanza che calcolo sara piu piccola
    let closestPos;
    for (let i = 0; i < a.length; i++){
        // mi prendo la distanza assoluta tra il punto p e la posizione del drone dentro a[i]
        // perche il risultato potrebbe anche essere negativo e non avrebbe senso
        let dist = Math.abs(distanzaEuclidea(a[i], p));

        // se la distanza calcolata e minore di quella salvata in precedenza e
        // la differenza assoluta tra loro due e' >= di epsilon (la soglia di precisione)
        // allora imposto quel punto come closestPosition e la distanza come closestDistance.
        // PS: ho messo >= di epsilon perche per far si che 2 numeri siano uguali devono essere minori stretti di epsilon
        // quindi se la differenza assoluta e' = ad epsilon non sono uguali
        if (dist < closestDist && Math.abs(dist - closestDist) >= epsilon){
            closestDist = dist;
            closestPos = a[i];
        }
    }
    return closestPos;
}

let a = [{x: 0, y: 0, z: 10}, {x: 12.4, y: -5, z: 3}, {x: 1, y: 100, z: 4.8}];
let b = [{x: 0, y: 0, z: 15}, {x: 10.25, y: 0, z: 0}, {x: 0, y: 10, z: 0}];
console.log(dronePiuVicino(a, {x: 0, y: 0, z: 0}, 0.5));
console.log(dronePiuVicino(b, {x: 0, y: 0, z: 0}, 0.5));