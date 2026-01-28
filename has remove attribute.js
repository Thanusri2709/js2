var myimage=document.querySelector("#myimage");
var btntoogle=document.querySelector("#btntoggle");
btntoogle.addEventListener("click",()=>{
    if(myimage.hasAttribute("src")){
        myimage.removeAttribute("src");
    }
    else
    {
        myimage.setAttribute("src","dog1.jpg")
    }
});