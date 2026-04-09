// Basically i wanna create a matrix determinat calculator with typescript by using laplace theorem.
type NestedArray<T> = (T | NestedArray<T>)[];
function deepCopy<T>(inputArray: NestedArray<T>): NestedArray<T> {
    let res: NestedArray<T> = [];
    for (let i = 0; i < inputArray.length; i++) {
        if (Array.isArray(inputArray[i])) {
            res.push(deepCopy(inputArray[i] as NestedArray<T>));
        } else {
            res.push(inputArray[i]);
        }
    }
    return res;
}

function calculateDeterminant(m:number[][]):number{
    if (m.length == 1) {return m[0][0]} // the determinant of [n] is n
    let determinant = 0
    for (let i = 0; i<m.length; i++){
        let newM =  deepCopy(m)
        newM.splice(0,1); // remove the first row
        // remove the column at i position
        for (let j = 0; j< newM.length; i++) {
            newM[j].splice(i, 1);
        }
        determinant += calculateDeterminant(newM);
    }
    return determinant
}


// 3x3 Matrix
let myMatrix: number[][] = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
]

console.log(calculateDeterminant(myMatrix));
