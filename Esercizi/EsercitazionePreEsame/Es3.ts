enum TipoLavaggio {
    Intensivo = 90,
    Secco = 60,
    Delicati = 30
}
enum TipoTessuto {
    Cotone = "Cotone",
    Seta = "Seta",
    Sintetico = "Sintetico",
    Lana = "Lana"
}
const INCOMPATIBILITIES: Record<TipoLavaggio, TipoTessuto[]> = {
    [TipoLavaggio.Intensivo]: [TipoTessuto.Seta, TipoTessuto.Lana],
    [TipoLavaggio.Secco]: [TipoTessuto.Sintetico],
    [TipoLavaggio.Delicati]: []
}
const MULTIPLIERS: Record<TipoTessuto, number> = {
    [TipoTessuto.Cotone]: 1.1,
    [TipoTessuto.Seta]: 2,
    [TipoTessuto.Sintetico]: 0.9,
    [TipoTessuto.Lana]: 1.75,
}
type Lavaggio = [TipoTessuto, TipoLavaggio];
class LavaggioError extends Error {
    constructor(modalita: TipoLavaggio, tessuto: TipoTessuto) {
        super(`Il/La ${tessuto} e' incompatibile con il lavaggio ${TipoLavaggio[modalita]}`);
        this.name = "LavaggioError";
    }
}

function swap(arr: Lavaggio[], i: number, j: number) {
    [arr[i], arr[j]] = [arr[j], arr[i]];
}
function getTempoEffettivo(lavaggio: Lavaggio): number {
    const [tessuto, modalita] = lavaggio;
    return modalita * MULTIPLIERS[tessuto];
}
function partition(arr: Lavaggio[], low: number, high: number) {
    const pivot = arr[high];
    const pivotN = getTempoEffettivo(pivot);
    let i = low - 1;
    for (let j = low; j < high; j++) {
        const currentN = getTempoEffettivo(arr[j]);
        if (currentN < pivotN) {
            i++;
            swap(arr, i, j);
        }
    }
    swap(arr, i + 1, high);
    return i + 1;
}
function quicksort(arr: Lavaggio[], low: number = 0, high: number = arr.length - 1) {
    if (low < high) {
        const pivotIndex = partition(arr, low, high);
        quicksort(arr, low, pivotIndex - 1);
        quicksort(arr, pivotIndex + 1, high);
    }
    return arr;
}


function processa(lavaggi: Lavaggio[]): void {
    for (const [tessuto, modalita] of lavaggi) {
        if (INCOMPATIBILITIES[modalita]?.includes(tessuto)) {
            throw new LavaggioError(modalita, tessuto);
        }
    }
    quicksort(lavaggi);
}