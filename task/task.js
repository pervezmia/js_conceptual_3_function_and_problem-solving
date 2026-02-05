/* Task -1:
Find the lowest number in the array below.
const heights2 = [167, 190, 120, 165, 137];
*/

function min(heights) {
    // console.log(heights);
    let lowest = heights[0];
    for (const height of heights) {
        // console.log(height);
        if (height < lowest) {
            lowest = height;
        }
    }
    return lowest;
}
const heights = [167, 190, 120, 165, 137];
const lowestHeight = min(heights)
// console.log("The lowest height of heights Array is",lowestHeight);

/* 
Task -2:
Find the friend with the smallest name.
const heights2 = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];
*/

function smallName(names) {
    // console.log(names);
    let lowestName = names[0];
    // console.log(lowestName.length);
    for (const name of names) {
        // console.log(name);
        if (name.length < lowestName.length)
            lowestName = name;
    }
    return lowestName;
}
const names = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];
const smallestName = smallName(names)
// console.log("The small name of names array is:",smallestName);


/* 
Task-3:
Your task is to calculate the total budget required to buy electronics:

    laptop = 35000 tk
    tablet = 15000 tk
    mobile = 20000 tk
Write a JavaScript function named calculateElectronicsBudget that takes in the number of laptop, tablets, and mobile and returns the total money required.
*/
const electronics = [
    { name: "laptop", price: 35000, Quantity: 2 },
    { name: "tablet", price: 15000, Quantity: 2 },
    { name: "mobile", price: 20000, Quantity: 2 }
]

function calculateElectronicsBudget(electronics) {
    // console.log(electronics);
    let sum = 0;
    for (const electronic of electronics) {
        // console.log(electronic);
        const perElectricTotal = electronic.price * electronic.Quantity;
        sum = sum + perElectricTotal;
    }
    // console.log(sum);
    return sum;
}
const result = calculateElectronicsBudget(electronics);
// console.log("Total required money is",result);


/* 
Task-4:
You are given an array of phone objects, each containing information about the model, brand, and price. Your task is to write a JavaScript function named findAveragePhonePrice that takes this array as input and returns the average price of phone.

Input


    const phones = [
        { model: "PhoneA", brand: "Iphone", price: 95000 },
        { model: "PhoneB", brand: "Samsung", price: 40000 },
        { model: "PhoneC", brand: "Oppo", price: 26000 },
        { model: "PhoneD", brand: "Nokia", price: 35000 },
        { model: "PhoneE", brand: "Iphone", price: 105000 },
        { model: "PhoneF", brand: "HTC", price: 48000 },
    ];
    */

const phones = [
    { model: "PhoneA", brand: "Iphone", price: 95000 },
    { model: "PhoneB", brand: "Samsung", price: 40000 },
    { model: "PhoneC", brand: "Oppo", price: 26000 },
    { model: "PhoneD", brand: "Nokia", price: 35000 },
    { model: "PhoneE", brand: "Iphone", price: 105000 },
    { model: "PhoneF", brand: "HTC", price: 48000 },
];

function findAveragePhonePrice(phones) {
    // console.log(phones);
    const length = phones.length;
    // console.log(length);
    let totalPrice = 0;
    for (const phone of phones) {
        // console.log(phone);
        totalPrice = totalPrice + phone.price;
    }
    // console.log(totalPrice);
    const averagePrice = totalPrice / length;
    // console.log(averagePrice);
    return averagePrice.toFixed(2);
}
const averagePrice = findAveragePhonePrice(phones);
// console.log(averagePrice);

/* 
Task -5: (Hard)
For each employee their current salary is calculated by multiplying yearly increment with experience then adding the result to the starting salary. Now calculate is the total salary has to be provided by the company in a month.

 const employees = [
            { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
            { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
            { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
            { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
        ];
        
        */
const employees = [
    { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
    { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
    { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
    { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
];

function salary (employees){
    // console.log(employees)
    let totalSalary = 0;
    for (const employee of employees){
        // console.log(employee)
        const salary = employee.starting + employee.increment;
        // console.log(salary)
        totalSalary = totalSalary +salary;

    }
    return totalSalary;
}
const totalSalary = salary(employees)
console.log("The company provides total salary in a month is",totalSalary);