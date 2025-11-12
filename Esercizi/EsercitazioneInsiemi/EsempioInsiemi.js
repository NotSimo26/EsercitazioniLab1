
function inserisciMulti(M, elemento, quantita){
    M[elemento] = quantita;
}

function rimuoviMulti(M, elemento, quantita){
    if (elemento in M){
        if (M[elemento] > quantita){
            M[elemento] -= quantita;
        }else{
            delete M[elemento];
        }
    }
}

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

function intersezioneMulti(M1, M2){
    let result = {};
    for (let elemento in M1){
        if (elemento in M2){
            result[elemento] = Math.max(M1[elemento], M2[elemento]);
        }
    }
    return result;
}

function sottoinsiemeMulti(M1, M2){
    for (let elemento in M1){
        if (!(elemento in M2) || M1[elemento] > M2[elemento]){
            return false;
        }
    }
    return true;
}


let multiInsieme = {'mela': 5, 'pera': 2, 'banana': 1};
let multiInsieme2 = {'mela': 10, 'pera': 2, 'banana': 1, 'arancia': 5};


console.log("\nM1: ",multiInsieme);
console.log("\nM2: ",multiInsieme2);
console.log("\n M1 Unito M2");
console.log(unioneMulti(multiInsieme, multiInsieme2));
console.log("\n M1 Intersecato M2");
console.log(intersezioneMulti(multiInsieme, multiInsieme2));

console.log("\n M1 Sottoinsieme di M2");
console.log(sottoinsiemeMulti(multiInsieme, multiInsieme2));
console.log("\n M2 Sottoinsieme di M1");
console.log(sottoinsiemeMulti(multiInsieme2, multiInsieme));