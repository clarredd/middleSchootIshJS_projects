this.onload=function(){addListeners();catchErrors();};
var buttons=["1","2","3","4"];
var ulaz=[];
var kombinacija=[];
function catchErrors(){
    this.onerror=function(){alert("ERROR");};
}
function addListeners(){
    for(let btn of buttons){
        let elem=document.getElementById(btn);
        elem.dataset.ok=true;
        elem.addEventListener('click',function(){
            klik(btn);
        });
    }
    noviElement();
}
var randint=(a,b)=>Math.round(a+(Math.random()*(b-a)));
function dodajNovi(){
    kombinacija.push(buttons[randint(0,buttons.length-1)]);
}
function noviElement(){
    dodajNovi();
    ponovi();
}
function ponovi(){
    for(let id of buttons){
        let elem=document.getElementById(id);
        elem.dataset.ok=false;
        elem.click();
        alert(elem.id);
    }
}
function gameOver(){
    ulaz=[];
    kombinacija=[];
    dodajNovi();
}
function klik(id){
    var elem=document.getElementById(id);
    alert("data "+ulaz+" "+"kombinacija: "+kombinacija+" "+elem.dataset.ok);
    if(elem.dataset.ok){
        masina(id);
    }
    elem.dataset.ok=true;
}
function masina(id){
    if(ulaz.length===kombinacija.length){
        if(ulaz===kombinacija){
            noviElement();
        }else{
            gameOver();
        }
    }else{
        ulaz.push(id);
    }
}