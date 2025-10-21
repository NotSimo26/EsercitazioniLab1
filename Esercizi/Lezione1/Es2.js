const readline = require('readline/promises');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function getFahrenheit(celsiusDegrees) {
  return (celsiusDegrees * 1.8 + 32);
}

async function main() {
  let cDegrees = await rl.question('Inserisci i gradi celsius: ');
  rl.close();
  
  let fDegrees = getFahrenheit(Number(cDegrees));
  console.log("I gradi fahrenheit sono: " + fDegrees);
}

main();