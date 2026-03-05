let students = JSON.parse(localStorage.getItem("students")) || []

function displayStudents(){

let table = document.getElementById("studentTable")
table.innerHTML=""

students.forEach((student,index)=>{

table.innerHTML += `
<tr>
<td>${index+1}</td>
<td>${student.name}</td>
<td>${student.email}</td>
<td>${student.course}</td>
<td>${student.phone}</td>

<td>

<button class="edit" onclick="editStudent(${index})">Edit</button>

<button class="delete" onclick="deleteStudent(${index})">Delete</button>

</td>

</tr>
`
})

}

function saveStudent(){

let id=document.getElementById("studentId").value
let name=document.getElementById("name").value
let email=document.getElementById("email").value
let course=document.getElementById("course").value
let phone=document.getElementById("phone").value

let student={name,email,course,phone}

if(id===""){
students.push(student)
}
else{
students[id]=student
}

localStorage.setItem("students",JSON.stringify(students))

clearForm()
displayStudents()

}

function editStudent(index){

let student=students[index]

document.getElementById("studentId").value=index
document.getElementById("name").value=student.name
document.getElementById("email").value=student.email
document.getElementById("course").value=student.course
document.getElementById("phone").value=student.phone

}

function deleteStudent(index){

students.splice(index,1)

localStorage.setItem("students",JSON.stringify(students))

displayStudents()

}

function clearForm(){

document.getElementById("studentId").value=""
document.getElementById("name").value=""
document.getElementById("email").value=""
document.getElementById("course").value=""
document.getElementById("phone").value=""

}

displayStudents()