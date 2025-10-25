function contaParole(a) {
    let result = {};
    for (let i = 0; i < a.length; i++){
        // se gia c'e' la chiave incremento il contantore, senno
        // la creo e la inizializzo a 1
        if (result[a[i]]){
            result[a[i]]++;
        }else{
            result[a[i]] = 1;
        }
    }
    return result;
}

let a = ["array", "funzioni", "if", "object", "if", "ArRaY", "IF"];
console.log(contaParole(a));