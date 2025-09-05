//my program manages student scores
const students = [];
    // let student1 = {
    //     name: "James Doe",
    //     score: 30,
    // };
    // console.log(student1);

function addStudent(name, score) {  

    const newStudent = {
        name: name,
        score: score

    };
 students.push(newStudent);
      
console.log(`Student ${name} with score ${score} was added`);
   
}
addStudent("Jane Smith", 45);
addStudent("Hannah Ekagha", 95);


function listStudents() {
    console.log("Student List:");
    for(let i in students) {
        const student = students[i];
        console.log(`Name: ${student.name}, Score: ${student.score}`);
    }
}

listStudents();


function checkPassFail() {
    for(let i in students) {
        const student = students[i];
        if (student.score>=50) {
            console.log(`${student.name} has passed.`);
        } else {
            console.log(`${student.name} has failed.`);
        }
    }
}

checkPassFail();

addStudent("James John", 65);
addStudent("Jack Smith", 32);
addStudent("Jill Mat", 28);
addStudent("Max Miller", 80);

listStudents();

checkPassFail();
