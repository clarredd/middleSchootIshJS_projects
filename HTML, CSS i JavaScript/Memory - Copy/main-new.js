var settings={
    ikonice:["icons/sijalica.jpg","icons/kuca.jpg","icons/xo.jpg","icons/zvezdica.jpg",
    "icons/downloaded/blueprint.png","icons/downloaded/eraser.png","icons/downloaded/computer.png","icons/downloaded/light-bulb.png",
    "icons/downloaded/paint-palette.png","icons/downloaded/vector.png"],
    nista:"icons/kvacica.jpg",
    upitnik:"icons/upitnik.jpg"
}
var x=0,y=0;
var pobede=0;
var click_data={
    prvi:null,
    drugi:null
};
function proveri_pobeda(){
    var result=!(x===0&&y===0);
    for(let _x=0;_x<x;_x++){
        for(let _y=0;_y<y;_y++){
            let elem=document.getElementById(_x+":"+_y);
            result=result&&elem.src==settings. nista;
        }
    }
    if(result){
        pobede++;
        document.getElementById('pobede').textContent=pobede;
        alert("You won! ");
    }
}
var klikovi;
function start(){
    if(confirm("Sigurno? ")){
    var broj1=parseInt(prompt("Unesite broj redova. "));
    var broj2=parseInt(prompt("Unesite broj kolona. "));
    //alert(settings.ikonice.length);
    if(!broj1||!broj2){
        start();//greška u main.js
    }else if(broj1*broj2/2>settings.ikonice.length||broj1*broj2%2===1){
        alert("Vaši brojevi nisu odgovarajući. ");
        start();//greška u main.js
    }else{
        klikovi=0;
        x=broj1;
        y=broj2;
        prikazKlikovi();
        make_game(broj1,broj2);
    }
    }
}
function reset(){
    document.getElementById('game').innerHTML='';
    pobede=0;
    x=0,y=0;
    document.getElementById('pobede').textContent=pobede;
    klikovi=0;
    prikazKlikovi();
}
function prikazKlikovi(){
    document.getElementById('klikovi').textContent=klikovi;
}
function make_game(broj1,broj2){
    var game=document.getElementById('game');
    game.innerHTML="";
    function randint(prvi,drugi){
        return prvi+Math.round(Math.random()*(drugi-prvi));
    }
    var matrix=[];
    var rand=[];
    var copy_of_settings=settings.ikonice.concat([]);//ako se koristi samo settings.ikonice sve funkcije izvršene nad copy_of_settings će biti izvršene i nad settings.ikonice, ali bukvalno copy_of_settings=... neće biti izvršeno, kao i "delete copy_of_settings"
    for(let a=0;a<broj1*broj2/2;a++){
        let poz=randint(0,copy_of_settings.length-1);
        //alert(poz);
        //alert(copy_of_settings.length-1);
        rand.push(copy_of_settings[poz]);
        copy_of_settings.splice(poz,1);//delete copy_of_settings[poz];
    }
    delete copy_of_settings;
    //alert(settings.ikonice);
    //alert(rand);
    var dostupne_ikonice=rand.concat(rand);
    for(let y=0;y<broj1;y++){
        matrix.push([]);
        //alert(dostupne_ikonice);
        for(let x=0;x<broj2;x++){
            let slika=dostupne_ikonice[randint(0,dostupne_ikonice.length-1)];
            matrix[y].push(slika);
            dostupne_ikonice.splice(dostupne_ikonice.indexOf(slika),1);
        }
    }
    delete dostupne_ikonice;
    for(let y=0;y<matrix.length;y++){
        let row=document.createElement('tr');
        game.appendChild(row);
        for(let x=0;x<broj2;x++){
            let field=document.createElement('td');
            row.appendChild(field);
            let image=document.createElement('img');
            field.appendChild(image);
            image.id=x+":"+y;
            image.dataset.slika=matrix[y][x];//greška u main.js
            image.src=settings.upitnik;
            image.style.width="50px";
            image.style.height=image.style.width;
            image.onclick=function(){
                klikni(x+":"+y);
            };
        }
    }
}
/*
function klikni(id){
    //alert();
    if(click_data.prvi&&!(id===click_data.prvi)){
        let elem=document.getElementById(id);
        elem.src=elem.dataset.slika;
        click_data.drugi=id;

        let elem1=document.getElementById(click_data.prvi);
        let elem2=document.getElementById(click_data.drugi);
        elem2.src=elem2.dataset.slika;
        //alert();
        setTimeout(function(){},3000);
        if(document.getElementById(click_data.prvi).src===document.getElementById(click_data.drugi).src){
            elem1.src=settings.nista;
            elem2.src=settings.nista;
            elem1.onclick=function(){};
            elem2.onclick=function(){};
        }else{
            elem1.src=settings.upitnik;
            elem2.src=settings.upitnik;
        }
        click_data.prvi=null;
        click_data.drugi=null;          
    }else{
        let elem=document.getElementById(id);
        elem.src=elem.dataset.slika;
        click_data.prvi=id;
    }
}*/
var sledeci=function(){};
function klikni(id){
    if(click_data.prvi&&!(id===click_data.prvi)){
        let elem=document.getElementById(id);
        elem.src=elem.dataset.slika;
        click_data.drugi=id;

        let elem1=document.getElementById(click_data.prvi);
        let elem2=document.getElementById(click_data.drugi);
        elem2.src=elem2.dataset.slika;
        if(document.getElementById(click_data.prvi).src===document.getElementById(click_data.drugi).src){
            sledeci=function(){
                elem1.src=settings.nista;
                elem2.src=settings.nista;
                elem1.onclick=function(){};
                elem2.onclick=function(){};
                klikovi++;
                prikazKlikovi();
                proveri_pobeda();
            }
        }else{
            sledeci=function(){
                elem1.src=settings.upitnik;
                elem2.src=settings.upitnik;
                elem1.onclick=function(){klikni(elem1.id)};
                elem2.onclick=function(){klikni(elem2.id)};
                klikovi++;
                prikazKlikovi();
            }
        }
        click_data.prvi=null;
        click_data.drugi=null;
        elem1.onclick=sledeci;
        elem2.onclick=sledeci;    
    }else{
        sledeci();
        let elem=document.getElementById(id);
        elem.src=elem.dataset.slika;
        click_data.prvi=id;
    }
}
addEventListener('load',function(){
    addEventListener('error',function(){
        alert("ERROR");
    });
});