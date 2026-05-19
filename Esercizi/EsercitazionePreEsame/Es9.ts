function drawTriangle(n:number){
    if (n<=0){return};
    for (let i=1;i<=n;i++){
        let str = ""
        for(let j = 0; j<i; j++){
            str+="*";
        }
        console.log(str);
    }
}

function getCenter(max:number, n:number){
    let str = ""
    max = max - n;
    for(let i = 1; i<=max; i++){
        str += " ";
    }
    return str
}

function drawTree(n:number){
    if (n<=1){return}
    let currentLenght = 1
    for (let i = 1; i<=n;i++){
        let str = ""
        for(let j = 0; j<currentLenght; j++){
            str+="*";
        }
        console.log(getCenter(n, Math.round(currentLenght/2))+str);
        currentLenght+=2;
    }
    console.log(getCenter(n, 1)+"*");
}
console.log("--------------------")
drawTriangle(6)
console.log("--------------------")
drawTree(6)
console.log("--------------------")