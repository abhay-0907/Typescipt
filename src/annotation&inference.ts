//? Type Annotation
let isFinished:boolean = true;
console.log(isFinished);

//? Type Inference
let grade = 9; //! Infered as number by TS
console.log(grade)

//? Catching Error
let username = "John Doe";
// username = 1090; //! error: type 'number' is not assignable to type 'string'
console.log(username);