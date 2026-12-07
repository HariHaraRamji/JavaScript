const mybut=document.getElementById("but");
const myla=document.getElementById("la");
const myla1=document.getElementById("la1");
const myla2=document.getElementById("la2");
const min=1;
const max=1000;
let rn;
let rn1;
let rn2;
mybut.onclick=function(){
    rn=Math.floor(Math.random()*max)+min;
    rn1=Math.floor(Math.random()*max)+min;
    rn2=Math.floor(Math.random()*max)+min;
    myla.textContent=rn;
    myla1.textContent=rn1;
    myla2.textContent=rn2;

}