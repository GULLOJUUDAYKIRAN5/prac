ages=[1,2,3,4,5];
//add age 5
console.log(ages);
n=prompt("enter the age to be added at end ");
ages.push(n);
console.log(ages);
//remove the latested added age
ages.pop();
console.log(ages);
//convert the ages into strings
//console.log(ages.tostring());
console.log(ages);
names=["uday","kiran","naveen"];
//connect ages with names
console.log(ages.concat(names));
console.log(ages);
//add the new age at start
x=prompt("enter the age to be added at th front");
ages.unshift(x);
console.log(ages);
//delete the first age
ages.shift();
console.log(ages);
console.log(ages.slice(2,4));
ages.splice(0,0,100);
console.log(ages);
