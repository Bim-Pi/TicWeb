document.addEventListener("DOMContentLoaded",()=>{
let board=Array(9).fill("");
let current="X";
const el=document.getElementById("game-board");
function draw(){
el.innerHTML="";
board.forEach((v,i)=>{
let c=document.createElement("div");
c.className="cell";
c.textContent=v;
c.onclick=()=>move(i);
el.appendChild(c);
});
}
function move(i){
if(board[i])return;
board[i]=current;
current=current==="X"?"O":"X";
draw();
}
document.getElementById("reset-btn").onclick=()=>{
board=Array(9).fill("");
current="X";
draw();
};
draw();
});