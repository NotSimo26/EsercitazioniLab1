// Basically i wanna create a matrix determinat calculator with javascript by using laplace theorem.

function deepCopy(inputArray) {
	let res = [];
    for (let i = 0; i<inputArray.length; i++){
        if (Array.isArray(inputArray[i])){
            res.push(deepCopy(inputArray[i]));
        }else{
            res.push(inputArray[i]);
        }
    }
	return res;
}
function calculateDeterminant(m){
    if (m.length == 1) {return m[0][0]} // the determinant of [n] is n
    let determinant = 0
    if (m.length == 2){
        return (m[0][0] * m [1][1]) - (m[0][1] * m[1][0]) 
    }
    for (let i = 0; i<m.length; i++){
        let newM =  deepCopy(m)
        let oldRow = newM.splice(0,1); // remove the first row
        // remove the column at i position
        for (let j = 0; j< newM.length; j++) {
            newM[j].splice(i, 1);
        }
        determinant += oldRow[0][i] * calculateDeterminant(newM) * Math.pow(-1,i);
    }
    return determinant
}


// 3x3 Matrix
let myMatrix = [
    [1,0,1],
    [0,2,1],
    [1,1,1]
]
// 4x4 Matrix
let myMatrix2 = [
    [1,1,1,1],
    [1,2,3,4],
    [3,4,5,6],
    [1,4,7,3]
]

let hugeMatrix = []
for (let i = 0; i < 11; i++){
    hugeMatrix[i] = []
    for (let j = 0; j < 11; j++){
        hugeMatrix[i][j] = 1;
    }
    hugeMatrix[i][i] = 0;
}

const start = performance.now()
console.log(calculateDeterminant(hugeMatrix));
const end = performance.now()
console.log(`Tempo: ${(end - start).toFixed(6)} ms`);