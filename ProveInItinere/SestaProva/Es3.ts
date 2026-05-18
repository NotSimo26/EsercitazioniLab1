enum RequestState{
    Draft = "Draft",
    Review = "Review",
    Approved = "Approved",
    Rejected = "Rejected",
    Archived = "Archived"
}
const STATE_POINTS:Record<RequestState, number> = {
    Draft: -1,
    Review: 0,
    Approved: 1,
    Rejected: -2,
    Archived: 3
}
class InvalidTransitionError extends Error{
    current_state:RequestState;
    target_state:RequestState;
    constructor(current_state:RequestState,target_state:RequestState){
        super();
        this.current_state = current_state;
        this.target_state = target_state
    }
}
class InvalidOperationError extends Error{}
class MyRequest{
    #title:string;
    #content:string;
    #state:RequestState;
    static #transactionGraph:Record<RequestState, string[]> = {
        Draft: ["Review"],
        Review: ["Approved", "Rejected"],
        Approved: ["Archived"],
        Rejected: ["Draft"],
        Archived: []
    }
    constructor(title:string, content?:string){
        this.#title = title;
        this.#content = content ? content:"TBD";
        this.#state = RequestState.Draft;
    }
    #checkIfCanChangeState(new_state:RequestState){
        let neighbors:string[] = MyRequest.#transactionGraph[this.#state]
        if (!neighbors){
           return false;
        }
        let found:boolean = false;
        for (let i = 0; i< neighbors.length; i++){
            if (neighbors[i] === new_state){
                found = true;
                break;
            }
        }
        if (!found){return false}
        return true
    }
    advance(new_state:RequestState){
        if (!(this.#checkIfCanChangeState(new_state))){
            throw new InvalidTransitionError(this.#state, new_state);
        }
        this.#state = new_state;
    }
    set content(s:string){
        if (this.#state !== RequestState.Draft && 
            this.#state !== RequestState.Rejected){
                throw new InvalidOperationError();
        }
        this.#content = s;
    }
    get content (){
        return this.#content;
    }
    get title (){
        return this.#title;
    }
    get state (){
        return this.#state;
    }
}

function score(requests:MyRequest[]){
    let myScore = 0
    for(let i = 0; i<requests.length; i++){
        myScore+= STATE_POINTS[requests[i].state]
    }
    return myScore;
}
