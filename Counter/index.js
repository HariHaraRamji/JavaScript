// const decrese=document.getElementById("dec");
// const reset=document.getElementById("res");
// const increase=document.getElementById("inc");
const count=document.getElementById("cnt");
let count1=0;
document.getElementById("inc").onclick=function(){
    count1++;
    count.textContent=count1;
}
document.getElementById("dec").onclick=function(){
    count1--;
    count.textContent=count1;
}
document.getElementById("res").onclick=function(){
    count1=0;
    count.textContent=count1;
}

