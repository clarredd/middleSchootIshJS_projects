var x=250,y=250,boja="white";
var canvasId="can";
var xx=5;
var yy=5;
function osveziCan(){
    var canvas=document.getElementById(canvasId);
    canvas.setAttribute("width",x+"px");
    canvas.setAttribute("height",y+"px");
    podesi();
}
function podesi(){
    var canvas=document.getElementById(canvasId).getContext('2d');
    canvas.fillStyle=boja;
    canvas.fillRect(0,0,x,y);
}
function keymanager(Event){
    switch(Event.keyCode){
        case 37:
            x-=xx;
            break;
        case 39:
            x+=xx;
            break;
        case 38:
            y-=yy;
            break;
        case 40:
            y+=yy;
            break;
    }
    osveziCan();
}
addEventListener('load',function(){
    document.getElementById('RESET').addEventListener('click',function(){
        x=250;
        y=250;
        boja="white";
        xx=5;
        yy=5;
        osveziCan();
    });
    document.getElementById('xy').addEventListener('click',function(){
        alert("Trenutna podesavanja su:(sirina pa visina) "+xx+" i "+yy+".");
        xx=parseInt(prompt("Unesite promenu sirine. "));
        yy=parseInt(prompt("Unesite promenu visine. "));
    });
    document.getElementById('dugme').addEventListener('click',function(){
        alert("Trenutna boja: "+boja);
        boja=prompt("Unesite boju. ");
        podesi();
    });
    addEventListener('error',function(){
        alert("ERROR");
    });
    addEventListener('keydown',keymanager);
});