// duck structure
type User = {
    name: string;
    age: number;
}

const admin = {
    name: "john",
    age: 25,
    email: "john@example.com"
}
const newUser: User = admin // email is not in User type but it will work in newUser because of duck Structure.
console.log(newUser);



// Extraction of the data. 
type basicInfo = {
    name: string;
    age: number;
    email: string;
}

type address = {
    city: string,
    pincode: number,
    state: string,
    country: string,
}

type employee = {
    basicInfo: basicInfo,
    add: address,
    education: "Graduate",
    salary: "10LPA"
}

const employee1: employee = {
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
}
console.log(employee1);





interface todoItem {
    id: number,
    title: string,
    description: string,
    completed: boolean;
}

type createTODO = Omit<todoItem, "id">;

const updateTODO: Partial<todoItem> = {
    completed: true
}

const addTODO = (item: createTODO) => {
    console.log("TODO created successfully")
}
addTODO({
    title: "Learning typescript",
    description: "Mastering TypeScript",
    completed: false
})
