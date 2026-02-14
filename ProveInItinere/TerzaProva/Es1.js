function differenzaCoppie(A,k){
    let result = 0; // inizializzo a 0 
    // Semplicemente mi scorro l'array e dentro questo ciclo lo scorro una seconda volta
    // partendo da una poizione dopo a quella di i, in questo modo comparo tutte le
    // possibili coppie senza ripetizioni, probabilmente c'e' un modo piu
    // efficiente ma per semplicita faccio cosi
    for (let i = 0; i < A.length; i++){
        for(let j = i + 1; j < A.length; j++){
            // se la differenza tra loro due modulo k (divisione intera) 
            // non ha resto, allora e' divisibile
            if (Math.abs(A[i]-A[j])%k === 0){
                result += 1; // quindi se e' divisibile aggiungo di 1 la quantita di coppie divisibili
            }
        }
    }
    return result;
}

console.log(differenzaCoppie([2,5,8,11], 3));
console.log(differenzaCoppie([1,2,3], 5));