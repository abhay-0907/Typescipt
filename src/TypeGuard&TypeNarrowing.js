function printInfo(params) {
    if (typeof params === "string") {
        console.log("Person name is ".concat(params));
    }
    else {
        console.log("Person age is ".concat(params));
    }
}
function takeUser(user) {
    if ('admin' in user && user.admin === true) {
        console.log("Admin user name is ".concat(user.name));
    }
    else {
        console.log("Normal user name is ".concat(user.name));
    }
}
var add = function (param1, param2) {
    if (typeof param1 === "number" && typeof param2 === "number") {
        return param1 + param2;
    }
    else {
        return param1.toString() + param2.toString();
    }
};
var result1 = add(10, 30);
var result2 = add("2", 4);
console.log(typeof result1);
console.log(typeof result2);
