let gameSeq = [];
let userSeq = [];

let btns = ["purple","yellow","red","green"];

let started = false;
let level = 0;
let maxlevel = 0;

let h2 = document.querySelector('h2');

// Game started or not
document.addEventListener("keypress",function(){
    if(started == false){
        console.log("Game Started");
    }
    started = true;
    levelup();
})

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash")
    },550);
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash")
    },550);
}


 function levelup(){
    userSeq=[];
    level++;
    maxlevel = Math.max(maxlevel,level);
    h2.innerText =`level ${level}`;

    // choose random button
    let randIdx = Math.floor(Math.random()*4);
    let randClr = btns[randIdx];
    let randbtn = document.querySelector(`.${randClr}`);
    gameFlash(randbtn);
    // console.log(randIdx);
    // console.log(randClr);
    // console.log(randbtn);
    gameSeq.push(randClr);
    console.log(gameSeq);
    gameFlash(randbtn);
}

function checkAns(idx){
    // console.log("current level: ",level);
    if(userSeq[idx]==gameSeq[idx]){
        console.log("same value");
        if(userSeq.length==gameSeq.length){
            setTimeout(levelup,1000);
        }
    }
    else{
        h2.innerHTML=`Game Over! your score was <b>${level}</b> press any key to start.<br> Highest Score: <b>${maxlevel}</b> </br>`
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },100)
        reset();
    }
}

function btnPress(){
    let btn = this;
    // console.log(this)
    userFlash(btn);

    let userClr = btn.getAttribute("id");
    console.log(userClr);
    userSeq.push(userClr);
    checkAns(userSeq.length-1);
};

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}
function reset(){
    started = false;
    gameSeq = [];
    userSeq=[];
    level = 0;
}