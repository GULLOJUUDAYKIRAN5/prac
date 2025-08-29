let x=document.querySelector("div");

curmode='light';
x.onmouseover=()=>
{
if(curmode==='light')
{
  curmode='dark';
  console.log("dark")
  let back_col=document.querySelector("body");
  back_col.style.backgroundColor="black";
}
else
{
  curmode='light';
  console.log("light");
  let back_col=document.querySelector("body");
  back_col.style.backgroundColor="white";
}
}