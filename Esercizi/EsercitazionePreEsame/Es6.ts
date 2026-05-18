type value = {
    current:number,
    max:number
}

type MultiInsieme<T> = Map<T, value>
function deepCopy<T>(a:MultiInsieme<T>,b:MultiInsieme<T>){
    b.forEach(function(value, key){
        a.set(key, value);
    })
}
class HWMSet<T>{
    #multiInsieme:MultiInsieme<T>;
    constructor(toCopy?:Iterable<T>|HWMSet<T>){
        this.#multiInsieme = new Map();
        if (!toCopy){return}; //per non nidificare troppo
        if (toCopy instanceof HWMSet){
            deepCopy(this.#multiInsieme, toCopy.#multiInsieme);
        }else{
            for(let key of toCopy){
                this.put(key);
            }
        }
    }
    put(e:T){
        let oldValue = this.#multiInsieme.get(e)
        if (!oldValue){
            this.#multiInsieme.set(e, {current:1, max:1});
        }else{
            let newValue = {current:oldValue.current, max:oldValue.max};
            newValue.current+=1;
            if (newValue.current > newValue.max){
                newValue.max = newValue.current
            }
            this.#multiInsieme.set(e, newValue);
        }
    }
    take(e:T){
        const data = this.#multiInsieme.get(e);
        if (!data||data.current<=0){return}
        data.current -=1;
        this.#multiInsieme.set(e, data);
    }
    cnt(e:T){
        const data = this.#multiInsieme.get(e);
        // non e' specificato ma guardando i test case vuole che venga restituito 0
        // anche se intuitivamente io avrei restituito null o undefined, stessa cosa per 
        // il metodo max sotto
        if (!data){return 0} 
        return data.current;
    }
    max(e:T){
        const data = this.#multiInsieme.get(e);
        if (!data){return 0}
        return data.max;
    }
    *bydelta(){
        let res:[T,number][] = []
        this.#multiInsieme.forEach(function(value:value, key:T){
            res.push([key, value.max - value.current]);
        })
        res.sort((a,b) => b[1]-a[1])
        for(let i = 0; i<res.length; i++){
            yield res[i]
        }
    }
}

var h5=new HWMSet("ma che bel castello marcondirondirondello")
var ao=new HWMSet(h5)
