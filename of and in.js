let x=prompt("enter your name");
let j=0;
// for of for strings
for(let i of x)
{
    console.log(i);
    j++;
}
console.log("the size of x is",j);
// for in for objects
let student=
{
    name:"kiran",
    age:10,
    height:5.10,
}
console.log(student);
for(let i in student)
{
    console.log(i,":",student[i]);
}