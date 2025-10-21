function swap(arr, i, j) {
  [arr[i], arr[j]] = [arr[j], arr[i]];
}
function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    // Se il nome nell'oggetto in posizione j e' alfabeticamente minore del nome del pivot salvato
    // allora lo scambio e incremento i
    if (arr[j].nome.localeCompare(pivot.nome) < 0) {
      i++;
      swap(arr, i, j);
    }else if (arr[j].nome.localeCompare(pivot.nome) == 0){ // se i nomi sono uguali confronto l'eta, come richiesto dall'esercizio
        if (arr[j].eta > pivot.eta){
            i++;
            swap(arr, i, j);
        }
    }
  }
  swap(arr, i + 1, high);
  return i + 1;
}
function quicksort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pivotIndex = partition(arr, low, high);
    quicksort(arr, low, pivotIndex - 1);
    quicksort(arr, pivotIndex + 1, high);
  }
  return arr;
}
function ordinaPersone(p){
    // In teoria, dato che vado a cambiare dati su degli oggetti, dovrei fare una copia profonda dell'array e crearmene un altro se
    // non voglio modificare l'array originale, ma per semplicità lascio cosi'
    quicksort(p);
    return p;
}

let p = [{nome: "Marta", eta: 22}, {nome: "Marta", eta: 23}, {nome: "Paola", eta: 18}, {nome: "Davide", eta: 19}];
console.log("Array NON Ordinato: \n", p)

let orderedP = ordinaPersone(p);
console.log("Array Ordinato: \n", orderedP)

2
