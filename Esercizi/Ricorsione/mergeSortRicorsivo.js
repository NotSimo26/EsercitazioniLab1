function merge(arr1, arr2){
    let result = [];
    let i = 0, j = 0, k = 0; // gli indici per i 2 array da comparare e quello da restituire come risultato
    // Ciclo fin quando non raggiungo la fine di tutti e due
    while( i  < arr1.length  || j < arr2.length ){
        // Se ancora tutti e due sono da scorrere verifico quale ha il numero piu piccolo
        if ( i < arr1.length && j < arr2.length ){
            if (arr1[i] < arr2[j]){
                result[k] = arr1[i];
                i++;
            }else{
                result[k] = arr2[j];
                j++;
            }
            k++;
        }else if ( i < arr1.length ){ // se arr2 e' finito semplicemente copio il resto di arr1 in result
            result[k] = arr1[i];
            i++;
            k++;
        }else if ( j < arr2.length ){ // se arr1 e' finito semplicemente copio il resto di arr2 in result
            result[k] = arr2[j];
            j++;
            k++;
        }
    }
    return result;
}
function mergeSort(arr){
    if (arr.lenght === 0 || arr.length === 1){
        return arr;
    }
    // Math.ceil restituisce l'intero successivo se gli viene dato un numero con la virgola
    // proprio quello che mi serve per fare il mergesort, devo prendere la meta' + 1 dell'array
    // se l'array ha cardinalita' dispari
    let leftIndex = Math.ceil(arr.length/2);
    let leftArr = [];
    let rightArr = [];
    // slice e' un metodo negli array che restituisce sostanzialmente una copia dell'array che parte da indice
    // x1 e arriva a x2-1, x1 e x2 sono i parametri che passo
    leftArr = arr.slice(0, leftIndex);
    rightArr = arr.slice(leftIndex, arr.length);
    let orderedLeft = mergeSort(leftArr); // Ricorsione che fa si che prima si ordinano quelli piu piccoli
    let orderedRight = mergeSort(rightArr); // Ricorsione che fa si che prima si ordinano quelli piu piccoli
    return merge(orderedLeft, orderedRight);
}

console.log(mergeSort([2,4,5,3,1,6]));