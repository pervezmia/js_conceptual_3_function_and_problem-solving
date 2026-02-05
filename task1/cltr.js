function add (a,b){
    return a+b;
}
function subtract (a,b){
    return a-b;
}
function multiply (a,b){
    return a*b;
}
function divided (a,b){
    return a/b;
}



function calculator (m,n,operation){
    if(operation === "add"){
        const addition = add(m,n);
        return addition
    } 
    else if (operation === "sub"){
        const sub = subtract(m,n);
        return sub;
    }
    else if(operation === "mult"){
        const multi = multiply (m,n);
        return multi;
    }
    else if(operation === "div"){
        const divide = divided(m,n);
        return divide;
    }
    else {
        return `only "add", "subtract", "multiply", "divided", "modulus`
    }
}
const result = calculator(120, 10, "div");
console.log(result);