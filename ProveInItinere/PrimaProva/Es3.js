function swap(arr, i, j) {
  [arr[i], arr[j]] = [arr[j], arr[i]];
}
function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    // Se il nome in posizione j e' alfabeticamente minore del nome del pivot salvato
    // allora lo scambio e incremento i
    if (arr[j][0].localeCompare(pivot[0]) < 0) {
      i++;
      swap(arr, i, j);
    }else if (arr[j][0].localeCompare(pivot[0]) == 0){ // se i nomi sono uguali confronto la matricola
        if (arr[j][1] > pivot[1]){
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
    // ricorsione
    quicksort(arr, low, pivotIndex - 1);
    quicksort(arr, pivotIndex + 1, high);
  }
  return arr;
}
function filtraCorso(a, f){
    let result = [];
    
    for (let i = 0; i < a.length; i++){
        // [0] = nome, [1] = matricola 

        // probabilmente ci sono metodi migliori per capire se un numero e' di 6 cifre
        // ma visto che il numero e' un intero positivo di 6 cifre controllo solo se e maggiore di 100k
        // e minore di 999k, poi ovvviammente controllo se la funzione f ritorna true 
        if (a[i][1] % 1 == 0 && a[i][1] >= 100000 && a[i][1] <= 999999 && f(a[i][1]) == true){
            result.push(a[i]);
        }
    }

    // ora ordino l'array result utilizzando una funzione che usa il quicksort che scrissi
    // un po di giorni fa per un esercizio che richiedeva un ordinamento simile, adattandola
    // a questo esercizio
    quicksort(result);
    return result;
}


let a = [["Rossi", 697319], ["Marroni", -692145], ["Verdi", 699455], ["Bianchi", 681510], ["Bianchi", 690000]];
console.log(filtraCorso(a, n => n % 5 == 0));
