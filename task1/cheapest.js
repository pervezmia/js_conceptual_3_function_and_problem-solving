// const prices = [10000, 12000, 500, 13000, 14000, 15000, 16000, 80000, 5000, 4000, 60000, 1000];


// cheapest price 

// function minimumPrice (prices){
//     // console.log(price)
//     let min = prices[0];
//     for (const price of prices){
//         // console.log(price);
//         if(price<min){
//             min = price;
//         }
//     }
//     return min;
// }
// const minPrice = minimumPrice(prices);
// console.log(minPrice);

//max price 

// function maxPrice (prices){
//     // console.log(prices);
//     let max = prices[0];
//     for (const price of prices){
//         if(price>max){
//             max = price;
//         }
//     }
//     return max;
// }
// const maximunPrice = maxPrice(prices);
// console.log("Maximum Price is",maximunPrice)


//Array of Mobiles 
const mobiles = [
    {name: "Samsung", Price: 20000, camera: "12mp", color: "Black"},
    {name: "xoami", Price: 30000, camera: "12mp", color: "Black"},
    {name: "Oppo", Price: 25000, camera: "12mp", color: "Black"},
    {name: "IPhone", Price: 120000, camera: "12mp", color: "Black"},
    {name: "walton", Price: 20000, camera: "12mp", color: "Black"},
    {name: "Symphony", Price: 15000, camera: "12mp", color: "Black"},
    {name: "HTC", Price: 32000, camera: "12mp", color: "Black"},
    {name: "Ital", Price: 8000, camera: "12mp", color: "Black"},
    {name: "Techno", Price: 12000, camera: "12mp", color: "Black"}
]


//Cheapest Phone---->

// function lowBudgetPhn (mobiles){
//     // console.log(mobiles);
//     let min = mobiles[0];
//     for(const mobile of mobiles){
//         // console.log(mobile);
//         if(mobile.Price<min.Price){
//             min = mobile;
//         }
//     }
//     console.log(min);
// }
// const cheapestPhone =lowBudgetPhn(mobiles);



//Expensive pHone ---->

function heightBudgetPhn (mobiles){
    // console.log(mobiles);
    let maxPhone = mobiles[0];
    for (let i=0; i<mobiles.length; i++){
        // console.log(mobiles[i]);
        if(mobiles[i].Price>maxPhone.Price){
            maxPhone = mobiles[i];
        }
    }
    // console.log(maxPhone);
    return maxPhone;
}
const expensivePhone = heightBudgetPhn(mobiles)
console.log(expensivePhone);

