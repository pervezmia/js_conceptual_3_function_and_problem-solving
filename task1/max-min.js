// const num1 = 20;
// const num2 = 11;
// if(num1>num2){
//     console.log(num1);
// } else {
//     console.log(num2);
// }

// find the maximin number in Array 
const nums = [12,32,43, 4, 23, 55, 32, 42, 89,23, 41, 44];

function maxNum (num){
    // console.log(num);
    let max = num[0];
    // for(const n of num){
    //     if(n>max){
    //         max = n;
    //     }
    // }
    for (let i=0; i<=num.length; i++){
        if(num[i]>max){
            max= num[i];
        }
    }
    // console.log(max);
    return max;
}
const getMaxNum = maxNum (nums)
// console.log(getMaxNum);


// the small number in an array;

function smallNum (numbers){
    // console.log(numbers);
    let min = numbers[0];
    // for (const num of numbers){
    //     if(num < min){
    //         min = num;
    //     }
    // }

    for(let i =0; i<numbers.length; i++){
        if(numbers[i]<min){
            // min = numbers[i];
            min = numbers[i];
        }
    }
    return min;
}
const numbers =[29, 32, 332, 44, 53, 7, 3, 787, 66, 8, 6];
const getMinNum = smallNum(numbers)
console.log(getMinNum);