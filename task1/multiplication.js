/*
*chair ---> 3 cft;
*table ---> 10 cft;
*bed ---> 50 cft;
*/

function woodQuantity(table , chair, bed){
    // console.log(table , chair, bed)
    const perChairWood = 3;
    const perTableWood = 10;
    const perBedWood = 50;

    const totalWoodOfChair = perChairWood*chair;
    const totalWoodOfTable = perTableWood*table;
    const totalWoodOfBed = perBedWood*bed;

    console.log("totalWoodBed", totalWoodOfBed);
    console.log("totalWoodTable", totalWoodOfTable);
    console.log("totalWoodChair", totalWoodOfChair);

    const totalWood = totalWoodOfBed+totalWoodOfChair+totalWoodOfTable;

    return totalWood;

}

const table = 1;
const chair = 3;
const bed = 1;

const getTotalWood = woodQuantity(table , chair, bed);
console.log(getTotalWood);


/*
* shirt price ---> 500;
*pant price ---> 300;
*shoe price ---> 900;
*/

function totalPrice (shirt, pant, shoe){
    const perShirtPrice = 500;
    const perPantPrice = 300;
    const perShoePrice = 900;

    const totalShirtPrice =perShirtPrice * shirt;
    const totalPantPrice = perPantPrice * pant;
    const totalShoePrice = perShoePrice * shoe;
    console.log(totalShirtPrice, totalPantPrice, totalShoePrice);

    const total = totalPantPrice + totalShirtPrice + totalShoePrice;
    return total; 
}
const shirtQuantity = 2;
const pantQuantity = 2;
const shoeQuantity = 5;
const total = totalPrice(shirtQuantity, pantQuantity, shoeQuantity);
console.log("Total products price is",total);