class AlberoInvalido extends Error{}
class NodoBinT <T>{
    val:T;
    label:string;
    children:[left?: NodoBinT<T>,right?:NodoBinT<T>]
    constructor(val:T, label?:string){
        this.val = val;
        this.label = label ? label:"";
        this.children = [];
    }
    add(...nodes: NodoBinT<T>[]):void{
        if (nodes.length<=0 || nodes.length>2 || this.children.length>2){
          throw new AlberoInvalido();
        }
        for(let i = 0; i<nodes.length; i++){
          this.children.push(nodes[i])
        }
    }
    *visit():IterableIterator<T>{
      yield this.val;
      for (let child of this.children) {
          if (child) {
              yield* child.visit();
          }
      }
    }
}