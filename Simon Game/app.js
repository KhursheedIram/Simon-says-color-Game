let div = document.querySelector("div");
let red= document.querySelector("#red");
let blue= document.querySelector("#blue");
let yellow= document.querySelector("#yellow");
let green= document.querySelector("#green");
let p = document.querySelector("p");
let col = ["red", "blue", "yellow", "green"];
let gSeq = [];
let uSeq = [];
let started = false;
let lev = 0;

document.addEventListener("keypress", function(){
    if(started==false){
        started = true;
        level();       
    }
});

function btnflash(randomCol){
    randomCol.classList.add("flash");
    setTimeout(()=> {
        randomCol.classList.remove("flash");
    }, 500);
    
}

function level(){
    uSeq = [];
    lev++;
    p.innerText = `Level ${lev}`;
    let rcoli = Math.floor(Math.random()*4);
    let rcol = col[rcoli];
    let rbut = document.querySelector(`#${rcol}`);
    btnflash(rbut);
    gSeq.push(rbut.id);
    console.log(`gseq is ${gSeq}`);
}

function checkAns(idx){
    console.log(`current level ${lev}`);
    if(gSeq[idx] === uSeq[idx]){
        if(uSeq.length == gSeq.length){
            setTimeout(level, 1000);
            
        }
    }
    else{
        p.innerText = `Game over. Your Score is ${lev}. Press any key to restart the game`;
        document.querySelector("body").classList.add("alert");
        setTimeout(function(){
            document.querySelector("body").classList.remove("alert");
        }, 250);
        reset();
    }
}

function bPress(){
    let btn = this;
    btnflash(btn);
    uSeq.push(btn.id);
    console.log(`useq is ${uSeq}`);
    checkAns(uSeq.length-1);

}

let albtn = document.querySelectorAll("button");
for(btn of albtn){
    btn.addEventListener("click", bPress);
}

function reset(){
    started = false;
    gSeq=[];
    uSeq=[];
    lev=0;  
}