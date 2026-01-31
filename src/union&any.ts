let statusCode:string | number; //? accept the variable of both types;
statusCode = 404; console.log(statusCode);
statusCode = 'Not found'; console.log(statusCode);

let userData: any = {name:"Alice"}
// console.log(userData.age.toFixed(2)) //! error: it will check on runtime even though userData.age is undefined. any stop to TS check.

function convertIntoRupees(value:string|number){
    if(typeof value === "number"){
        console.log(`${value} Dollers is equivalent to ${value * 85} Rupees`)
    }
    else if(typeof value === 'string'){
        console.log(`The price is $${value}`)
    }
    else{
        console.log(`Value should only in number or string`);
        
    }
}

convertIntoRupees(265); //? works
convertIntoRupees("63") //? works
// convertIntoRupeestrue); //! error