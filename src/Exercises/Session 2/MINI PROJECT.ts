enum gradelevel{
    no1 = "Freshman",
        no2 = "Sophomore",
            no3 = "Freshman",
                no4 = "Freshman",}

let gradelevel1: gradelevel = gradelevel.no1
let gradelevel2: gradelevel = gradelevel.no2
let gradelevel3: gradelevel = gradelevel.no3
let gradelevel4: gradelevel = gradelevel.no4

// tuple//////////

// type Subjects = [String, number]

// function SubData(Subj:Subjects) {
    
// const [SubjectName, Score] = Subj;

// console.log(`Did (${SubjectName}) and scored (${Score})% averagely`);
// }

// STUDENT INTERFACE

interface Student {
    name: string;
    age: number;
    gradelevel: gradelevel;
    Subjects: [string, number][];
}

//GENERATING STUDENT REPORT 

class Report {
    // PRIVATE LIST OF STUDENT

    private students: Student [] = [];

// ADDING STUDENT WITH OPTIONAL VALIDATION

    addStudent(student: Student): void { this.students.push(student);}



print(): void {
    this.students.forEach((student, index) => {

    console.log(`\nStudent #${index + 1}`);

    console.log(`Name ${student.name}`);
    console.log(`Age ${student.age}`);
    console.log(`Grade level ${student.gradelevel}`);
    console.log("Subjects:");

    student.Subjects.forEach(([subjectName, score]) => {
        console.log(`-${subjectName}: ${score}`);
});
});
}
    }
    

    const report = new Report ();

report.addStudent({
    name: "John Mark",
    age: 15,
    gradelevel: gradelevel3,
    Subjects: [["Math", 90], ["English", 80]]

});

report.addStudent({
    name: "Samuel Zach",
    age: 15,
    gradelevel: gradelevel2,
    Subjects: [["Math", 90], ["English", 80]]
});

report.print();

