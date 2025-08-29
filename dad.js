let divs=document.querySelectorAll(".mom");
console.log(divs);
for (let div of divs){
       console.log(div.innerText);
}
console.log(divs[0].innerText);


divs[0].innerText="hi dad";
//console.log(x[0].innerText);
divs[1].innerText="hi bro";
//console.log(x[1].innerText);
divs[2].innerText="hi sis";
//console.log(x[2].innerText);