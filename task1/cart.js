const products = [
    {name: "Shampoo", price: 300, Quantity: 2},
    {name: "Chiruni", price: 100, Quantity: 3},
    {name: "shirt", price: 700, Quantity: 2},
    {name: "pant", price: 1200, Quantity: 1}
]

// total price of products
function getShoppingTotal (products){
    // console.log(products)
    let total = 0;
    for (const product of products){
        // console.log(product);
        total = total + product.price ;

    }
    // console.log(total);
    return total;
}
const total = getShoppingTotal(products);
// console.log(total);


//total price with Quantity 
function cart (products){
    // console.log(products);
    let totalPriceWithQuntity = 0;
    for (const product of products){
        const quantityPrice = product.price * product.Quantity;
        totalPriceWithQuntity = totalPriceWithQuntity + quantityPrice;
    }
    return totalPriceWithQuntity;
}
const cartTotal = cart(products);
console.log("Total Price is", cartTotal);
