window.onscroll=function dhl(){
    if(document.documentElement.scrollTop>165){
        document.getElementsByClassName("center-left")[0].classList.add("move")
        document.getElementsByClassName("center-left3")[0].classList.add("move1")
        document.getElementsByClassName("xcbox")[0].style.position="fixed"
        document.getElementsByClassName("xcbox")[0].style.top="25px"
    }else{
        document.getElementsByClassName("center-left")[0].classList.remove("move")
        document.getElementsByClassName("center-left3")[0].classList.remove("move1")
        document.getElementsByClassName("xcbox")[0].style.position="absolute"
        document.getElementsByClassName("xcbox")[0].style.top="145px"
    }

}
document.getElementsByClassName("Cx")[1].onmouseover=function mus(){
    document.getElementsByClassName("Cx")[1].classList.add("xc")
        document.getElementsByClassName("xcbox")[0].style.opacity=1
        document.getElementsByClassName("xcbox")[0].style.zIndex=1
        document.getElementsByClassName("xcbox")[0].style.left="180px"
}
document.getElementsByClassName("Cx")[2].onmouseover=function mus(){
    console.log(1);
    document.getElementsByClassName("Cx")[1].classList.remove("xc")
        document.getElementsByClassName("xcbox")[0].style.opacity=0
        document.getElementsByClassName("xcbox")[0].style.zIndex=-5 
        document.getElementsByClassName("xcbox")[0].style.left="-800px"
}
document.getElementsByClassName("xcbox")[0].onmouseover=function mus(){
    document.getElementsByClassName("Cx")[1].classList.add("xc")
        document.getElementsByClassName("xcbox")[0].style.opacity=1
        document.getElementsByClassName("xcbox")[0].style.zIndex=1
        document.getElementsByClassName("xcbox")[0].style.left="180px"
}
    document.getElementsByClassName("xcbox")[0].onmouseout=function mus(){

        document.getElementsByClassName("Cx")[1].classList.remove("xc")
            document.getElementsByClassName("xcbox")[0].style.opacity=0
            document.getElementsByClassName("xcbox")[0].style.zIndex=-1
            document.getElementsByClassName("xcbox")[0].style.left="-800px"
    }

document.getElementsByClassName("A")[0].style.color="#FFF"
var hdt
document.getElementsByClassName("center-left2")[0].onscroll=function hdt(){
    console.log(document.getElementsByClassName("center-left2")[0].scrollTop)
    if(document.getElementsByClassName("center-left2")[0].scrollTop>195&&document.getElementsByClassName("center-left2")[0].scrollTop<605){
       document.getElementById("Act").innerHTML="B";
       document.getElementsByClassName("A")[0].style.color="#000"
       document.getElementsByClassName("C")[0].style.color="#000"
       document.getElementsByClassName("B")[0].style.color="#FFF"
    }else if(document.getElementsByClassName("center-left2")[0].scrollTop>605&&document.getElementsByClassName("center-left2")[0].scrollTop<805){
        document.getElementById("Act").innerHTML="C";
        document.getElementsByClassName("B")[0].style.color="#000"
        document.getElementsByClassName("D")[0].style.color="#000"
       document.getElementsByClassName("C")[0].style.color="#FFF"
    }else if(document.getElementsByClassName("center-left2")[0].scrollTop>805){
        document.getElementById("Act").innerHTML="D";
        document.getElementsByClassName("C")[0].style.color="#000"
       document.getElementsByClassName("D")[0].style.color="#FFF"
    }
    else{
        document.getElementById("Act").innerHTML="A";
        document.getElementsByClassName("B")[0].style.color="#000"
       document.getElementsByClassName("A")[0].style.color="#FFF"
    }
}
var move=[document.getElementsByClassName("amove")[0],document.getElementsByClassName("amove")[1],document.getElementsByClassName("amove")[2],document.getElementsByClassName("amove")[3],document.getElementsByClassName("amove")[4],document.getElementsByClassName("amove")[5],document.getElementsByClassName("amove")[6]]
var ame=[ document.getElementsByClassName("ame")[0], document.getElementsByClassName("ame")[1], document.getElementsByClassName("ame")[2], document.getElementsByClassName("ame")[3], document.getElementsByClassName("ame")[4], document.getElementsByClassName("ame")[5], document.getElementsByClassName("ame")[6]]
move[0].onmouseover=function mus(){
    ame[0].style.display="block"
    document.getElementsByClassName("Cx")[1].classList.remove("xc")
    document.getElementsByClassName("xcbox")[0].style.opacity=0
    document.getElementsByClassName("xcbox")[0].style.zIndex=-1
    document.getElementsByClassName("xcbox")[0].style.left="-800px"
    document.getElementsByClassName("center-left")[0].style.zIndex=null
}
move[0].onmouseout=function mus(){
    ame[0].style.display="none"
    document.getElementsByClassName("center-left")[0].style.zIndex=1
}
move[1].onmouseover=function mus(){
    document.getElementsByClassName("Cx")[1].classList.remove("xc")
    document.getElementsByClassName("xcbox")[0].style.opacity=0
    document.getElementsByClassName("xcbox")[0].style.zIndex=-1
    document.getElementsByClassName("xcbox")[0].style.left="-800px"
    ame[1].style.display="block"
}
move[1].onmouseout=function mus(){
    ame[1].style.display="none"
}
move[2].onmouseover=function mus(){
    ame[2].style.display="block"
}
move[2].onmouseout=function mus(){
    ame[2].style.display="none"
}
move[3].onmouseover=function mus(){
    ame[3].style.display="block"
}
move[3].onmouseout=function mus(){
    ame[3].style.display="none"
}
move[4].onmouseover=function mus(){
    ame[4].style.display="block"
}
move[4].onmouseout=function mus(){
    ame[4].style.display="none"
}
move[5].onmouseover=function mus(){
    ame[5].style.display="block"
}
move[5].onmouseout=function mus(){
    ame[5].style.display="none"
}
move[6].onmouseover=function mus(){
    ame[6].style.display="block"
}
move[6].onmouseout=function mus(){
    ame[6].style.display="none"
}
var tz1=[document.getElementsByClassName("tz1")[0],document.getElementsByClassName("tz1")[1],document.getElementsByClassName("xc1")[0]]
var tz2=document.getElementsByClassName("tz2")[0]
var tz3=[document.getElementsByClassName("tz3")[0],document.getElementsByClassName("tz3")[1],document.getElementsByClassName("tz3")[2]]
var tz4=document.getElementsByClassName("tz4")[0]
var tz5=document.getElementsByClassName("tz5")[0]
tz1[0].onclick=function tz1(){
    window.open("../page4/index.html") 
}
tz1[1].onclick=function tz1(){
    window.open("../page4/index.html") 
}
tz1[2].onclick=function tz1(){
    window.open("../page4/index.html") 
}
tz2.onclick=function tz2(){
    window.open("../page7/index.html") 
}
tz3[0].onclick=function tz3(){
    window.open("../page8/index.html")
}
tz3[1].onclick=function tz3(){
    window.open("../page8/index.html")
}
tz4.onclick=function tz4(){
    window.open("../page5/index.html")
}
tz5.onclick=function tz5(){
    window.open("../page6/index.html")
}
document.getElementsByClassName("load")[0].onclick=function load(){
    window.open("../page2/index.html")
}
document.getElementById("logo1").onclick=function logo(){
    window.open("../page1/index.html")
}
document.getElementById("logo2").onclick=function logo(){
    window.open("../page1/index.html")
}