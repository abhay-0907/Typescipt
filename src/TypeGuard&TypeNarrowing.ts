function printInfo(params: string | number) {
    if (typeof params === "string") {
        console.log(`Person name is ${params}`);
    }
    else {
        console.log(`Person age is ${params}`);
    }
}

// printInfo("John");
// printInfo(30);

type normalUser = {
    name: string
}
type adminUser = {
    name: string,
    admin: boolean
}

function takeUser(user: normalUser | adminUser) {
    if ('admin' in user && user.admin === true) {
        console.log(`Admin user name is ${user.name}`);
    }
    else {
        console.log(`Normal user name is ${user.name}`);
    }
}

// takeUser({name:"Abhay",admin:false})
// takeUser({name:"John"})



type input = number | string;
const add = function (param1: input, param2: input): input {
    if (typeof param1 === "number" && typeof param2 === "number") {
        return param1 + param2;
    }
    else {
        return param1.toString() + param2.toString();
    }
}

const result1 = add(10, 30);
const result2 = add("2", 4);
// console.log(typeof result1)
// console.log(typeof result2)


interface creditCard {
    method: 'card',
    cardNumber: string,
    cvv: number
}

interface payPal {
    method: 'paypal',
    email: string
}

interface bitcoin {
    method: 'bitcoin',
    walletAddress: string
}

type payment = creditCard | payPal | bitcoin;

const processPayment = (params: payment) => {
    switch (params.method) {
        case "card":
            console.log(`Processing ${params.cardNumber}`);
            break;
        case "paypal":
            console.log(`Redirect to PayPal ${params.email}`);
            break;
        case "bitcoin":
            console.log(`Send coins to ${params.walletAddress}`);
            break;
    }
}