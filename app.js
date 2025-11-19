
let btn1 = document.getElementById("rock");
let btn2 = document.getElementById("paper");
let btn3 = document.getElementById("siscors");
let wintxt = document.getElementById("winner");
let robo = document.getElementById("robo");
let restart = document.getElementById("res");
let pa = document.getElementById("pa");
btn1.addEventListener("click",()=>{
    let num= (Math.random()*10)%3;
    let p=Math.floor(num)+1;
    let val = 1;
    if(p!=2 && p!=1){
        wintxt.innerHTML="<h3>you won <br> Robot choice : scissors<h3>";
    }else{
        wintxt.innerHTML = "<h3>you lost<br>click playagain<h3>";
    }
});
btn2.addEventListener("click",()=>{
    let num= (Math.random()*10)%3;
    let p=Math.floor(num)+1;
    let val = 2;
    if(p!=3 && p!=2){
        wintxt.innerHTML="<h3>you won <br> Robot choice : Rock<h3>";
    }else{
        wintxt.innerHTML = "<h3>you lost<br>click playagain<h3>";
    }
});
btn3.addEventListener("click",()=>{
    let num= (Math.random()*10)%3;
    let p=Math.floor(num)+1;
    let val = 3;
    if(p!=1 && p!=3){
        wintxt.innerHTML="<h3>you won <br> Robot choice : Paper<h3>";
    }else{
        wintxt.innerHTML = "<h3>you lost<br>click playagain<h3>";
    }
});

restart.addEventListener("click", () => {
    window.location.reload();
});
pa.addEventListener("click", () => {
    window.location.reload();
});