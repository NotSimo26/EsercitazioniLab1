function cm (A, k, n, m) {
    // A e' l'array flattato, quindi non una matrice
    // ma un array con tutti gli elementi della matrice vecchia
    // k e' la somma che sto cercando, n e' il numero di righe ed m di colonne
    for (let i = 0; i < n; i++) {
        for (let j = m*i ; j < m*(i+1); j++) {
            if (i > 0 && i < n-1 && j%m > 0 && j%m < m-1){ // Se non sono ai bordi (quindi posso ottenere i 4 vicini per la x)
                let sum = A[j] + A[j-(m-1)] + A[j-(m+1)] + A[j+(m-1)] + A[j+(m+1)];
                if (sum === k){
                    return [i, j%m]; // ritorno subito, cosi facendo che ritorna il primo A trovato nella riga e colonna
                }
            }
        }
    }
    return [-1,-1]; // -1,-1 coordinate fittizie che fanno diventare undefined su mirino
}

function mirino(A,k) {
  var [r,c]=cm(A.flat(1),k,A.length,A[0].length)
  return r>0?[r,c]:undefined
}

let A=[
    [3,	4,	1,	4,	5,	6,	0],
    [4,	3,	1,	1,	9,	7,	5],
    [12,4,	3,	3,	6,	1,	9],
    [5,	8,	11,	4,	-1,	5,	0],
    [4,	2, -15,	3,	4,	7,	1],
    [6,	-7,	3,	0,	4,	1,	6]
]

console.log(mirino(A, 13));
console.log(mirino(A, 33));