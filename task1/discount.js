/* 
*upto 100: ---> 100;
*more than 101 - 200: --->90;
*more than 200: ---> 70;
*/

function discount (product){
    // console.log(product);
    if(product>200){
        // console.log(70, "taka");
        // const price = ("30% discount and total price:",  70*product);//baba tumi akta variable a jekono ak dhoroner datatype rakhte parba... seta hok boolean hok number ba string na onno j kisu.
        const price = `30% discount and total price: ${product} x 70 = ${70*product} TK`; 
        return price;
    } else if (product>100){
        // console.log(90, "taka");
        const price = `10% discount and total price: ${product} x 90 = ${90*product} TK`; 
        return price;
    } else {
        // console.log(100, "taka");
        const price = `No discount and total price: ${product} x 100 = ${100*product} TK`; 
        return price;
    }
}
const product = 120;
const totalPrice = discount(product); 
console.log(totalPrice);

// const fruit = 90, true; //baba tumi akta variable a jekono ak dhoroner datatype rakhte parba... seta hok boolean hok number ba string na onno j kisu.
