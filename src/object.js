var admin = {
    name: "john",
    age: 25,
    email: "john@example.com"
};
var newUser = admin; // email is not in User type but it will work in newUser because of duck Structure.
console.log(newUser);
var employee1 = {
    basicInfo: {
        name: "john",
        age: 25,
        email: "john@example.com"
    },
    add: {
        city: "Delhi",
        pincode: 110001,
        state: "Delhi",
        country: "India"
    },
    education: "Graduate",
    salary: "10LPA"
};
console.log(employee1);
var updateTODO = {
    completed: true
};
var addTODO = function (item) {
    console.log("TODO created successfully");
};
addTODO({
    title: "Learning typescript",
    description: "Mastering TypeScript",
    completed: false
});
console.log(addTODO);
