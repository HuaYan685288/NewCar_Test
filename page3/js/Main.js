sj()
function sj(){
    for(var i=0;i<5;i++){
    var sjs=Math.floor(Math.random()*10)
    document.getElementsByClassName("sjs")[0].innerHTML+=sjs;
}   
}
document.getElementsByClassName("load")[0].onclick=function reg(){
    window.open("../page2/index.html")
}
document.getElementsByClassName("biglogo")[0].onclick=function reg(){
    window.open("../page1/index.html")
}