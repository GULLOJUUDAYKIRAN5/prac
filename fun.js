function hi()
{
    console.log("hello everyone")

}
hi();
//arrow function
let b=(a,c)=>
    {
        console.log(a+c)
        return a-c
    } 
    console.log(b(5,4))
let vowel=(s)=>
{
    let k=0;
    for(const i of s)
    {
       print(i)
       if (i==='a'|| i==='e'|| i==='i'||i==='u'||i==='o'){
        k+=1;
       }
    
    }
    console.log(k);

}
vowel("hello")
//for each function
arr=[1,2,3,4]
arr.forEach((val,i,a) => {
    console.log(val*2,a,i)
});