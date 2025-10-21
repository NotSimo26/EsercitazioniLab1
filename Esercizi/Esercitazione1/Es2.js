function myFunction(x) {
    return (x *x *x) - (6 * x * x) + (11 * x) - 6;
}

let max = -Infinity;
let min = +Infinity;
for (let i = 1; i <= 4; i += 0.01) {
    let y = myFunction(i);
    if(Math.abs(y) <=1e-6){
        console.log("Zero trovato in: " + i);
    }
    min = y < min ? y : min;
    max = y > max ? y : max;
}

console.log("Max: " + max);
console.log("Min: " + min);