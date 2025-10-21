const readline = require('readline/promises');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function getDivisori(n) {
  let divisori = [];
  for (let i = 1; i < n; i++) {
    if (n % i === 0) {
      divisori.push(i);
    }
  }
  return divisori;
}


function getNPerfetto(x){
    while(true){
        let divisori = getDivisori(x);
        let sommaDivisori = 0;
        for (let divisore of divisori) {
            sommaDivisori += divisore;
        }
        if (sommaDivisori == x){
          divisori.push(x);
            return divisori;
        }
        x += 1;
    }
}

async function main() {
    let x = Number(await rl.question("Inserisci il valore di x (intero): "));
    if (isNaN (x)|| x % 1 != 0) {
        console.log("Non hai inserito un numero intero");
    }
    let divisori = getNPerfetto(x);
    console.log("Numero perfetto trovato: " + divisori[divisori.length - 1]);
    console.log(divisori);
    rl.close();
}
main();





