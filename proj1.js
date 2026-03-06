let Boxes=document.querySelectorAll(".box");
let Reset_Btn=document.querySelector("#reset_btn");
let Message_Container=document.querySelector(".message_container");
let Winning_Message=document.querySelector("#winning_messsage");
let New_Game_btn=document.querySelector("#new_game_btn");


let turnO=true; //PlayerX,PlayerO;
let count=0;

const WinPatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
]; 


const game_draw= () => {
    Winning_Message.innerText=`The Match is Draw`;
    Message_Container.classList.remove("hide");
    disabled_Boxes();
}



const reset_game= () => {
    turnO=true;
    enabled_Boxes();
    Message_Container.classList.add("hide");
}


const disabled_Boxes= () =>{
    for(box of Boxes){
        box.disabled=false;
    }
};


const enabled_Boxes= () =>{
    for(box of Boxes){
        box.disabled=false;
        box.innerText="";
    }
}


const show_Winner= (Winner) =>{
    Winning_Message.innerText=`Congratulations Winner is ${Winner}`;
    Message_Container.classList.remove("hide");
    disabled_Boxes();
}


const checkWinner= () => {
    for(let pattern of WinPatterns){
        let pos1Val=Boxes[pattern[0]].innerText;
        let pos2Val=Boxes[pattern[1]].innerText;
        let pos3Val=Boxes[pattern[2]].innerText;
        
if(pos1Val !="" && pos2Val !="" && pos3Val !=""){
   if(pos1Val === pos2Val && pos2Val === pos3Val){
    show_Winner(pos1Val);
    return true;
   }
} 
}return false;
};


Boxes.forEach((box) => {
    box.addEventListener("click",() => {
        if(turnO){
            box.innerText="O";
            box.style.color = "#9B1B30"; 
            turnO=false;
        }else{
            box.innerText="X";
            box.style.color = "#1D4E89";
            turnO=true;  
        }
        box.disabled=true;
        count++;
    
        let isWinner=checkWinner();
    
        if(count === 9 && !isWinner){
            game_draw();
        }
    });
    
    });
    

New_Game_btn.addEventListener("click",reset_game);
Reset_Btn .addEventListener("click",reset_game)

