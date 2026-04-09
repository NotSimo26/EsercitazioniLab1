class Product {
    #name: string;
    #price: number;
    #category: string;
    constructor(name: string, price: number, category: string){
        this.#name = name;
        this.#price = price;
        this.#category = category;
    }
    set price (price: number){
        price = price<0 ? 0 : price; // se il prezzo e' negativo lo setto a 0
        this.#price = price;
    }
    get price(){
        return this.#price;
    }
    get name(){
        return this.#name;
    }
    get category(){
        return this.#category;
    }
}


function createDiscount(discount: number = 10){
    discount = discount < 0 ? 0 : discount; // se lo sconto e' negativo lo setto a 0
    discount = discount > 100 ? 100 : discount; // se lo sconto e' maggiore di 100 lo setto a 100
    return function(p:Product){
        let newProduct = new Product(p.name, p.price, p.category);
        newProduct.price = p.price * (100-discount) / 100 // ho fatto la proporzione
        return newProduct;
    }
}

let p1 = new Product("Prodotto 1", 100, "Categoria 1");
let discount10 = createDiscount();
let discountedP1 = discount10(p1);
console.log(p1.price);
console.log(discountedP1.price);