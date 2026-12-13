const student = [];
studentForm = document.getElementById("studentForm");

studentName = document.getElementById("studentName");
studentAge = document.getElementById("studentAge");
studentClass = document.getElementById("studentSlass");

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = studentName.value;
    const age = studentAge.value;
    const studentClassName= studentClass.value;
    if (name === "" || age === "" || studentClassName === "") {
        alert("Please fill in all fields");
        return;
    }
     const newStudent = {
            name: name,
            age: age,
            studentClass: studentClassName 
        }
        student.push(newStudent);
})
function displayStudent() {
    const studentList = document.getElementById("studentList");
    studentList.innerHTML = "";
    student.forEach(function(student) {
        const li = document.createElement(li);
    })
}