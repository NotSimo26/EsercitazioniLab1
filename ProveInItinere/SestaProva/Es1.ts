interface person {
    surname:string,
    name:string
}
function findPerson(array:person[],info:person):boolean{
    for(let i = 0; i<array.length; i++){
        if (array[i].name === info.name 
            && array[i].surname === info.surname){
            return true
        }
    }
    return false
}
function merge<T extends person>(a:T[],b:T[]):T[]{
    let res:T[] = [];
    for (let i = 0; i<b.length; i ++){
        if (findPerson(res,b[i])){
            continue;
        }
        res.push(b[i]);
    }
    for (let i = 0; i<a.length; i ++){
        if (findPerson(res,a[i])){
            continue;
        }
        res.push(a[i]);
    }
    res.sort(function(a,b){
        let surnameCompare = a.surname.localeCompare(b.surname);
        if (surnameCompare === 0){
            return a.name.localeCompare(b.name)
        }
        return surnameCompare;
    })
    return res;
}