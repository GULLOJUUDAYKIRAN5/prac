boxes=document.querySelectorAll(".box");
reset=document.querySelector("#reset");
turn=true;//x turn
boxes.forEach((box) => {
    //box.innerText="f";
    box.onclick=()=>
    {
        console.log("you clicked me");
        if(turn)
        {
        box.innerText="X";
        turn=false;
        }
        else
        {
            box.innerText="O";
            turn="true";
        }
        box.disabled=true;
    } 
    });
