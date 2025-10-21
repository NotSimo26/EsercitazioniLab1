function applicaNaturali(f,a){
    let result = [];
    let min = Infinity;
    let max = -Infinity;
    for(let i=0; i<a.length; i++){
        // se il numero e' negativo o non divisibile per 1 (non intero) allora metto undefined
        if (a[i] < 0 || a[i] % 1 !== 0){
            result.push(undefined);
            continue;
        }
        let y = f(a[i]);
        result.push(y);
        min = y < min ? y : min;
        max = y > max ? y : max;
    }
    min = min === Infinity ? null : min;
    max = max === -Infinity ? null : max;
    return {
        risultati: result,
        min: min,
        max: max
    };
}

console.log(applicaNaturali(x => x * x, [2, 5, -3, 4, 1.5, 0])) 