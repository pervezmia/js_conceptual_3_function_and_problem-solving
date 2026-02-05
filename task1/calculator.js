function add (n1,n2){
    return n1 + n2;
}

function subtract(n1,n2){
    return n1-n2;
}

function multiply (n1, n2){
    return n1*n2;
}

function divided (n1, n2){
    return n1/n2;
}

function calculator (a, b, operation){
    if(operation ==="add"){
        const result = add(a,b);
        return result;
    }
    else if (operation === "subtract"){
        const result = subtract(a,b);
        return result;
    } else if(operation === "multiply"){
        const result = multiply (a,b);
        return result;
    } else if( operation === "divided"){
        const result = divided(a,b);
        return result;
    }
    else {
        return "Only 'add', 'subtract', 'multiply', 'divided' operation is allowed."
    }
}

const result = calculator(4,5, "subtract");
console.log(result);