const productName: string = "computer"
const price: number = 12000
const discountAvailable: boolean = false

console.log(productName)
console.log(price)
console.log(discountAvailable)

// Convert this JS function to TypeScript and add types:
function getDiscount(price: number, discount: number): number {
    return price - price * discount;
}

console.log("result waye", getDiscount(100, 2))


// ⚠️ Dangerous any
function printLength(x: unknown) {
    if( typeof x === "string"){
        console.log(x.length)
    } else{
        console.log("Not a string — can't get length");
    }
    
}

printLength("hello world")
printLength(123)
