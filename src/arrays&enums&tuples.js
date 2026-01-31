//  🧠 Practice Question: The Student Class Database
var Grade;
(function (Grade) {
    Grade["A"] = "A-Grade";
    Grade["B"] = "B-Grade";
    Grade["C"] = "C-Grade";
    Grade["D"] = "D-Grade";
    Grade["F"] = "F-Grade";
})(Grade || (Grade = {}));
var classRegister = [];
var student1 = ["John", 20, Grade.A];
var student2 = ["Alice", 22, Grade.C];
classRegister.push(student1);
classRegister.push(student2);
console.log(classRegister);
