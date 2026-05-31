
let students = JSON.parse(localStorage.getItem("students")) || [];

function calculateGrade(total){
if(total>=270)return"A";
if(total>=225)return"B";
if(total>=180)return"C";
return"D";
}

function addStudent(){

let name=document.getElementById("name").value;
let roll=document.getElementById("roll").value;
let course=document.getElementById("course").value;

let m1=parseInt(document.getElementById("marks1").value)||0;
let m2=parseInt(document.getElementById("marks2").value)||0;
let m3=parseInt(document.getElementById("marks3").value)||0;

let total=m1+m2+m3;

let sgpa=(total/30).toFixed(2);

let grade=calculateGrade(total);

students.push({name,roll,course,total,sgpa,grade});

localStorage.setItem("students",JSON.stringify(students));

alert("Student Added");
}

function displayStudents(){

let list=document.getElementById("studentList");

if(!list)return;

list.innerHTML="";

students.forEach(student=>{

list.innerHTML+=`
<tr>
<td>${student.name}</td>
<td>${student.roll}</td>
<td>${student.course}</td>
<td>${student.total}</td>
<td>${student.sgpa}</td>
<td>${student.grade}</td>
</tr>`;
});
}

function searchStudent(){

let value=document.getElementById("search").value.toLowerCase();

let rows=document.querySelectorAll("#studentList tr");

rows.forEach(row=>{

let name=row.cells[0].innerText.toLowerCase();

row.style.display=name.includes(value)?"":"none";
});
}

displayStudents();
