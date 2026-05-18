class MoveToFrontC<t> {
    a:t[];
    f:(a:t,b:t) => boolean;
    constructor(a:t[], f: (a:t,b:t) => boolean){
        this.a = a;
        this.f = f;
    }
    move(k:t){
        for (let i:number = 0; i<this.a.length; i++){
            if (this.f(this.a[i], k)){
                let removed = this.a.splice(i,1)[0];
                this.a.unshift(removed);
                return i;
            }
        }
        return -1;
    }
}

let myMove = new MoveToFrontC<number>([1,2,3], function(a,b){if (a==b) {return true} else{return false}})
console.log(myMove.move(3))
console.log(myMove.a)