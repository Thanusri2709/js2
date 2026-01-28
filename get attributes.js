var myimage=document.querySelector("#myimage");
var btnset=document.querySelector("#btnset");
var btnget=document.querySelector("#btnget");
var result=document.querySelector("#result");
 
btnget.addEventListener("click",()=>{
    var imagesource=myimage.getAttribute("src");
    result.innerHTML=imagesource;
});
btnset.addEventListener("click",()=>{
    myimage.setAttribute("src","dog1.jpg");
});
