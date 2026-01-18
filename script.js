var count=0;

document.getElementById("minus").onclick = function (){
    count-=1;
    document.getElementById("zero").innerHTML = count;
}

document.getElementById("zero").onclick = function () {
    count=0;
    document.getElementById("zero").innerHTML = count;
}

document.getElementById("plus").onclick = function () {
    count+=1;
    document.getElementById("zero").innerHTML = count;
}

var maincontainer=document.getElementById("MainContainer");
var themeText= document.querySelector(".color h3");

function changeTheme(bgColor , textColor){
    maincontainer.style.background = bgColor;
    themeText.style.color = textColor;
}

document.querySelector(".lightblue").addEventListener("click",function(){
    changeTheme("rgb(131, 131, 244)","white","Light Blue");
})

document.querySelector(".mintgreen").addEventListener("click",function(){
    changeTheme("lightgreen","white","Mint Green");
})

document.querySelector(".softyellow").addEventListener("click",function(){
    changeTheme("rgb(255, 211, 128)","white","Soft Yellow");
})

document.querySelector(".peach").addEventListener("click",function(){
    changeTheme("lightblue","white","Peach");
})

document.querySelector(".green").addEventListener("click",function(){
    changeTheme("rgba(17, 162, 12, 0.546)","white","Green");
})

document.querySelector(".gold").addEventListener("click",function(){
    changeTheme("rgb(249, 228, 113)","white","Gold");
})

document.querySelector(".aqua").addEventListener("click",function(){
    changeTheme("rgb(134, 254, 254)","white","Aqua");
})

document.querySelector(".purple").addEventListener("click",function(){
    changeTheme("rgb(243, 128, 243)","white","Purple");
})

document.querySelector(".olive").addEventListener("click",function(){
    changeTheme("rgb(183, 183, 1)","white","Olive");
})

document.querySelector(".blue").addEventListener("click",function(){
    changeTheme("rgb(131, 131, 244)","white","Blue");
})

document.querySelector(".pink").addEventListener("click",function(){
    changeTheme("rgb(245, 201, 209)","white","Pink");
})

document.querySelector(".red").addEventListener("click",function(){
    changeTheme("rgb(249, 112, 112)","white","Red");
})
