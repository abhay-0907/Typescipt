//  🧠 Practice Question: The Student Class Database


enum Grade {
    A = "A-Grade",
    B = "B-Grade",
    C = "C-Grade",
    D = "D-Grade",
    F = "F-Grade"
}

type StudentRecord = [StudentName: string, Age: number, FinalGrade: Grade]

let classRegister: Array<StudentRecord> = [];
const student1: StudentRecord = ["John", 20, Grade.A];
const student2: StudentRecord = ["Alice", 22, Grade.C];

classRegister.push(student1);
classRegister.push(student2);
console.log(classRegister);