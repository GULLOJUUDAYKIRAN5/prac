let ele=document.createElement("button");
ele.innerText="click";
let div=document.querySelector("body");
ele.style.backgroundColor="green";
ele.style.color="white";
div.prepend(ele);
let para=document.createElement("h1");
para.innerHTML="<i>hello uday</i>";
div.before(para);