var meseci=["januar","februar","mart","april","maj","jun","jul","avgust","septembar","oktobar","novembar","decembar"];
function run(){
    var OD=parseInt(document.getElementById("od").value);
    var DO=parseInt(document.getElementById("do").value);

    document.title="Rezultati ("+OD+"-"+DO+")";
    document.body.innerHTML="";

    var rezultat=[];
    var broj=0;
    for(let godina=OD;godina<=DO;godina++){
        for(let mesec=0;mesec<12;mesec++){//0-11
            //alert(godina);
            let datum=new Date(godina,mesec,13,0,0,0,0);//trazi se svaki 13.
            if(datum.getDay()===5){//Ako je petak
                broj++;
                rezultat.push(meseci[datum.getMonth()]+" "+datum.getFullYear()+".");
            }
        }
        rezultat.push("TO JE SVE OD "+godina+". GODINE");
    }

    if(broj!==1){
        var rec="datuma";
    }else{
        var rec="datum";
    }
    var brojDatumaH1=document.createElement("h1");
    brojDatumaH1.textContent="Ima "+broj+" "+rec+". ";
    document.body.appendChild(brojDatumaH1);
    rezultat.forEach(elem=>{
        var p=document.createElement("p");//p tag
        p.textContent=elem;
        document.body.appendChild(p);
    });
    document.body.innerHTML+="<br><br> <a href=\"index.html\">Povratak</a>"
}