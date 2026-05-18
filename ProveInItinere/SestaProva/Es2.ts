type timestamp = {
    "minute": number,
    "hour" : number,
    "day": number,
    "month": number,
    "year": number
}
type UpdateFunction<T> = (a:T) => any
type Update<T> = {
    f:UpdateFunction<T>,
    timestamp:timestamp,
}
class EarlierUpdateError extends Error{
    timestamp:timestamp
    constructor(message:string,timestamp:timestamp){
        super(message);
        this.timestamp = timestamp
    }
}

function isTimestampBefore(t1:timestamp, t2:timestamp){
    if (t1.year > t2.year){
        return false
    }else if (t1.year < t2.year){
        return true;
    }
    if (t1.month > t2.month){
        return false
    }else if (t1.month < t2.month){
        return true;
    }
    if (t1.day > t2.day){
        return false
    }else if (t1.day < t2.day){
        return true;
    }
    if (t1.hour > t2.hour){
        return false
    }else if (t1.hour < t2.hour){
        return true;
    }
    if (t1.minute > t2.minute){
        return false
    }else if (t1.minute < t2.minute){
        return true;
    }
    return false; // stessa data
}
class UpdateChain <T>{
    #initial_value:T;
    #current_value:T;
    #updates:Update<T>[];
    constructor(initial_value:T){
        this.#current_value = initial_value;
        this.#initial_value = initial_value;
        this.#updates = [];
    }
    add(fun:UpdateFunction<T>, timestamp:timestamp){
        if (this.#updates.length>0 && 
            isTimestampBefore(timestamp, this.#updates[0].timestamp)){
                throw new EarlierUpdateError("Timestamp invalido", timestamp);
        }
        this.#current_value = fun(this.#current_value);
        this.#updates.unshift({f:fun, timestamp:timestamp});
    }

    get initial_value(){
        return this.#initial_value;
    }
    get current_value(){
        return this.#current_value;
    }
    get updates(){
        let res:Update<T>[] = [];
        // deep copy degli oggetti contenuti nell'array, in modo che
        // non si restituisca lo stesso riferimento
        for (let i = 0; i<this.#updates.length; i++){
            res.push({f:this.#updates[i].f, 
                timestamp: this.#updates[i].timestamp});
        }
        return res;
    }

}

const chain = new UpdateChain<number>(10);
chain.add((x:number)=>(x+1), {
    minute:10,
    hour:12,
    day:12,
    month:4,
    year:2026
})
console.log(chain.current_value);
chain.add((x:number)=>(x*2), {
    minute:11,
    hour:12,
    day:12,
    month:4,
    year:2026
})
console.log(chain.current_value);

console.log(chain.updates)
