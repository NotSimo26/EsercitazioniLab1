function trovaCoppieVicini(p, d){
    let result = [];
    for (let i = 0; i < p.length; i++){
        for (let j = i + 1; j < p.length; j++){
            // uso il valore assoluto, perche se l'eta di p[i] e' inferiore a p[j] il risultato sarebbe negativo
            // e a me interessa solo la differenza di eta' indipendentemente da chi e' piu' grande
            if (Math.abs(p[i].eta - p[j].eta) <= d){
                result.push([p[i].nome, p[j].nome]);
            }
        }
    }
    return result;
}

p = [{nome: "Marta", eta: 22}, {nome: "John", eta: 24}, {nome: "Alice", eta: 21}, {nome: "Fabio", eta: 18}, {nome: "Laura", eta: 19}];

console.log("\nControllo con d = 1\n",trovaCoppieVicini(p, 1), "\n");
console.log("Controllo con d = 2\n",trovaCoppieVicini(p, 2));
