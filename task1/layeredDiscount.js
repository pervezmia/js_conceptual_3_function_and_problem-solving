/* 
*first100 --> 100;
*101 to 200 --> 90;
*above 200 --> 70;
*/

function layeredDiscount(products){
    // console.log(products);
    if(products<=100){
        const fixedPrice = products*100;
        return fixedPrice;
    } else if(products<=200){
        const fixedPrice = 100 * 100;
        const discountPrice = products - 100;
        const totalDiscount = discountPrice*90;
        const total =fixedPrice + totalDiscount;
        return total; 
    } else {
        const fixedPrice = 100 * 100;
        const fixedPrice2 = 100*90;
        const discountPrice = products - 200;
        const totalDiscount = discountPrice*70;
        const total =fixedPrice+ fixedPrice2 + totalDiscount;
        return total;
    }
}
const products = 250;
const result = layeredDiscount(products);
console.log(result);