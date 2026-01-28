var myElement1=document.querySelector("#mybox1");
myElement1.addEventListener("mouseenter",()=>{
    myElement1.style.backgroundColor="yellow";
    myElement1.style.Color="black";
    myElement1.style.fontsize="10px";
    myElement1.style.fontweight="bold";
    myElement1.innerHTML="mouseenter";
});
myElement1.addEventListener("mouseleave",()=>{
    myElement1.style.backgroundColor="pink";
    myElement1.style.Color="black";
    myElement1.style.fontsize="10px";
    myElement1.style.fontweight="bold";
    myElement1.innerHTML="mouseleave";
});
