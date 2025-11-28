// Uso questa funzione che ho creato tempo fa
// nella lezione sugli insiemi e multi insiemi
function unioneMulti(M1, M2){
    let result = {};
    for (let elemento in M2){
        result[elemento] = M2[elemento];
    }
    for (let elemento in M1){
        if (elemento in result){
            result[elemento] += M1[elemento];
        }else{
            result[elemento] = M1[elemento];
        }
    }
    return result;
}


function unioneParziale(A,n){
    // uso un multiinsieme per salvarmi il numero
    // delle volte che un elemento appare, facendo semplicemente un
    // unione di multi insiemi con questo e quello salvato nell'array
    let multiInsieme = {};
    let result = {}; // insieme che poi devo restituire
    for (let i = 0; i<A.length; i++){
        multiInsieme = unioneMulti(multiInsieme, A[i]);
    }
    for (let elemento in multiInsieme){
        if(multiInsieme[elemento] === n){
            result[elemento] = 1; // semplicemente aggiungo l'elemento all'insieme da restituire
        }
    }
    return result;
}

let A = [{a: 1, b: 1},{b: 1, c: 1},{a: 1, c: 1, d: 1}];
console.log(unioneParziale(A,2));
console.log(unioneParziale(A, 1));
console.log(unioneParziale(A, 3));