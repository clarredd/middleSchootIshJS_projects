var predmeti={};//podaci o ocenama
var radi=true;//da li je pristup localStorage-u dozvoljen
var na;//na koliko decimala zaokružiti
var podaciOKliktanju={};//memorisanje podataka o tome koji je predmet otvoren
var napomene={};//podaci o napomenama između predmeta
this.onload=initate;//startup metoda
function set(){
    if(na){
        alert("Podešeno je na: '"+na+" decimalnih mesta'. ");
    }
    do{
        let a=prompt("Unesite na koliko decimala želite da zaokrugljujemo. ");
        na=parseInt(a);
        if(!(parseInt(a)===parseFloat(a))){
            na=null;
        }
    }while(!na)
    if(radi){
        sacuvaj();
    }
    osvezi();
}
function initate(){
    try{
    if(localStorage.getItem("obj")===null){
        localStorage.setItem("obj","{}");
        localStorage.setItem("klik","{}");
        localStorage.setItem("napomene","{}");
        alert("Dobrodošli! Zaključili smo da Vam je ovo prvi put da posećujete ovu stranicu. ");
    }else{
        povuciPodatke();
        osvezi();
    }
    }catch(e){//samo zbog sintakse
        alert("Oprostite, ali nije nam dozvoljen pristup memoriji. ");
        radi=false;
    }
    if(radi){
        if(!(localStorage.getItem("na"))){
            set();
        }
    }else{
        set();
    }
    this.addEventListener("error",()=>{alert("ERROR");});
}
function upgrade(obj){
    for(let attr in obj){
        if(attr in predmeti&&attr in obj){
            predmeti[attr]=predmeti[attr].concat(obj[attr]);
        }else{
            predmeti[attr]=obj[attr];
        }
    }
    if(radi){
        sacuvaj();
    }
}
function obradi(num,x){
    var e=10**x;
    var a=Math.round(num*e)/e;
    if(num===a){
        return a;
    }else{
        return "~"+a;
    }
}
function read(){
    if(confirm("NAPOMENA: Molimo Vas da za slučaj nepravilno organizovanih podataka koji je izvan naše kontrole prekopritate podatke pre procesa. "+"\n\n"+
    "Nastaviti? ")){
    var data=prompt("Unesite podatke o ocenama. ");
    if(data){
        let b=prompt("Unesite podatke o napomenama. ");
        if(b){
            try{
                upgrade(JSON.parse(data));
                napomene=JSON.parse(b);
                osvezi();
            }catch(e){
                alert("Vršilo se učitavanje do greške. Podaci nisu odgovarajući. ");
            }
        }
    }
    }
}
function code(){
    document.body.innerHTML="";
    var c=document.createElement("p");
    c.textContent="Podaci o ocenama: ";
    var d=document.createElement("p");
    d.textContent="Podaci o napomenama: ";
    var e=document.createElement("p");
    e.textContent=JSON.stringify(napomene);
    var a=document.createElement('p');
    a.textContent=JSON.stringify(predmeti);
    var b=document.createElement('p');
    b.textContent="Osvežite za povratak. ";
    document.body.appendChild(c);
    document.body.appendChild(document.createElement("br"));
    document.body.appendChild(a);
    document.body.appendChild(document.createElement("br"));
    document.body.appendChild(document.createElement("br"));
    document.body.appendChild(d);
    document.body.appendChild(document.createElement("br"));
    document.body.appendChild(e);
    document.body.appendChild(document.createElement("br"));
    document.body.appendChild(document.createElement("br"));
    document.body.appendChild(document.createElement("br"));
    document.body.appendChild(b);
    if(!radi){
        alert("Morate ubaciti ove podatke u program posle osveživanja! ");
    }
}
function povuciPodatke(){
    predmeti=JSON.parse(localStorage.getItem("obj"));
    na=parseInt(localStorage.getItem("na"));
    podaciOKliktanju=JSON.parse(localStorage.getItem("klik"));
    napomene=JSON.parse(localStorage.getItem("napomene"));
}
function sacuvaj(){
    localStorage.setItem("obj",JSON.stringify(predmeti));
    localStorage.setItem("na",na);
    localStorage.setItem("klik",JSON.stringify(podaciOKliktanju));
    localStorage.setItem("napomene",JSON.stringify(napomene));
}
function reset(){
    if(confirm("Sigurno želite resetovanje? Nastaviti? ")){
        /*
        if(radi){
            //localStorage.removeItem("obj");
            //initate();
            //localStorage.setItem("obj","{}");//osveezi to radi
        }else{
            alert("Oprostite, ali nije nam dozvoljen pristup memoriji. ");
        }
        */
        predmeti={};
        napomene={};
        osvezi();
    }
}
function add(){
    var predmet=prompt("Unesite ime novog predmeta. ");
    if(predmet){
    if(includes(predmeti,predmet)){
        alert("Predmet već postoji. ");
        add();
    }else{
        predmeti[predmet]=[];
        podaciOKliktanju[predmet]=false;
        napomene[predmet]={text:"",w:20,h:5};
        osvezi();
    }
    }
}
function includes(obj,key){
    var out=false;
    for(let k in obj){
        out|=k===key
    }
    return out;
}
function predvidiBuduciTekst(elem,Event={key:''}){
    var data=elem.value;//document.getElementById("glavno").value;
    data=data.replace(String.fromCharCode("\n",'\e'.charCodeAt(0))+'n');
    //var elem=document.getElementById("glavno");
    //alert(ObjToStr(Event));
    if(Event.key.length===1||Event.key==="Enter"||Event.key==="Backspace"||Event.key=="Delete"){
        var e=Event.key;
        if(e==="Enter"){
            e="\n";
        }
        if(e==="Backspace"){
            e='';
            //alert(e);
        }
        if(e==="Delete"){
            e='';
        }
        //alert(elem.selectionStart+" "+elem.selectionEnd)
        if(e===''&&elem.selectionStart===elem.selectionEnd){
            if(Event.key==="Delete"){
                var text=data.slice(0,elem.selectionStart)+data.slice(elem.selectionEnd+1,data.length);
            }else{
                var text=data.slice(0,elem.selectionStart-1)+data.slice(elem.selectionEnd,data.length);
            }
        }else{
            var text=data.slice(0,elem.selectionStart)+e+data.slice(elem.selectionEnd,data.length);//se jedno je jer vazi i kad je selectionStart===selectionEnd
        }
    }else{
       var text=data;
    }
    return text;
}
function osvezi(){
    if(radi){
    sacuvaj();
//    povuciPodatke();
    }
    var sveOcene=[];
    var elem=document.getElementById("view");
    elem.innerHTML="<legend>Predmeti</legend>";//"<summary>Predmeti</summary>";
    for(let predmet in predmeti){
        /**/let naddeo=document.createElement("details");//let deo=document.createElement("details");//let deo=document.createElement("fieldset");
        elem.appendChild(naddeo);
        let legenda=document.createElement("summary");//let legenda=document.createElement("legend");
        legenda.textContent=predmet;
        //naddeo/*or legenda*/ */.onclick=()=>{alert();};
        legenda.onclick=()=>{
            podaciOKliktanju[predmet]=!podaciOKliktanju[predmet];
            if(radi){
                sacuvaj();
            }
        };
        if(podaciOKliktanju[predmet]){
            naddeo.open=true;
        }
        /**/naddeo.appendChild(legenda);
        /**/let deo=document.createElement("fieldset");
        /**/naddeo.appendChild(deo);
        let dodajOcenu=document.createElement("button");
        dodajOcenu.textContent="Dodaj ocenu";
        dodajOcenu.addEventListener('click',()=>{
            var ocena,a=true;
            while(!ocena){
                a=prompt("Unesite ocenu koja će biti upisana kod predmeta '"+predmet+"'. ");
                ocena=parseInt(a);
                if(
                    !(parseFloat(a)===parseInt(a))
                    ||
                    !([1,2,3,4,5].includes(parseInt(a)))
                ){
                    ocena=null;
                }
                if(a===null){
                    ocena=5;
                }
            }
            if(a){
                let n=prompt("Unesite napomenu. ");
                if(n){
                    predmeti[predmet].push({ocena:ocena,napomena:n});
                }
            osvezi();
            }
        });
        deo.appendChild(dodajOcenu);
        let obrisi=document.createElement("button");
        deo.appendChild(obrisi);
        obrisi.textContent="Obriši predmet";
        obrisi.onclick=()=>{
            if(confirm("Da li sigurno želite da obrišete predmet '"+predmet+"'? Nastaviti? ")){
            delete predmeti[predmet];
            //alert(JSON.stringify(predmeti));
            if(JSON.stringify(predmeti)==="{}"){//if(predmeti==={}){
                document.getElementById("view").innerHTML="";
            }else{
                osvezi();
            }
            }
        };
        deo.appendChild(document.createElement('br'));

        let table=document.createElement("table");
        table.border=1;
        deo.appendChild(document.createElement('br'));
        let tabela=document.createElement("tbody");
        table.appendChild(tabela);
        tabela.innerHTML="<tr><th>Ocena</th><th>Povratna informacija</th><th>Obriši</th><th>Premesti na vrh</th><th>Premesti na dno</th></tr>";
        for(let index in predmeti[predmet]){
            let red=document.createElement("tr");
            tabela.appendChild(red);
            let ocena=document.createElement("td");
            red.appendChild(ocena);
            let napomena=document.createElement("td");
            red.appendChild(napomena);
            let d=document.createElement("td");
            red.appendChild(d);
            let dugme=document.createElement("button");
            d.appendChild(dugme);
            ocena.textContent=predmeti[predmet][index].ocena;
            let b=boja(predmeti[predmet][index].ocena);
            ocena.style.color="white";
            ocena.style.backgroundColor=b;
            napomena.textContent=predmeti[predmet][index].napomena.replace("\\n","\n");
            napomena.style.color="white";
            napomena.style.backgroundColor=b;
            dugme.textContent="Obriši";
            dugme.style.color="white";
            dugme.style.backgroundColor=b;
            dugme.onclick=()=>{
                var a=predmeti[predmet][index];
                if(confirm("Sigurno želite da obrišete ocenu '"+a.ocena+"' kod predmeta '"+predmet+"' pod napomenom '"+a.napomena+"'?")){
                predmeti[predmet].splice(index,1);
                //alert(JSON.stringify(predmeti));
                osvezi();
                }
            };
            let polje4=document.createElement("td");
            red.appendChild(polje4);
            let polje5=document.createElement("td");
            red.appendChild(polje5);
            let naVrh=document.createElement("button");
            polje4.appendChild(naVrh);
            let naDno=document.createElement("button");
            polje5.appendChild(naDno);
            naVrh.textContent="Premesti na vrh";
            naVrh.style.color="white";
            naVrh.style.backgroundColor=b;
            naDno.textContent="Premesti na dno";
            naDno.style.color="white";
            naDno.style.backgroundColor=b;
            naVrh.onclick=()=>{
                var a=predmeti[predmet][index];
                if(confirm("Da li ste sigurni da želite da premestite ocenu '"+a.ocena+"' pod napomenom '"+a.napomena+
                "' koja se nalazi u predmetu '"+predmet+" na vrh? Nastaviti? ")){
                    predmeti[predmet].splice(index,1);
                    predmeti[predmet]=[a].concat(predmeti[predmet]);
                    osvezi();
                }
            };
            naDno.onclick=()=>{
                var a=predmeti[predmet][index];
                if(confirm("Da li ste sigurni da želite da premestite ocenu '"+a.ocena+"' pod napomenom '"+a.napomena+
                "' koja se nalazi u predmetu '"+predmet+" na dno? Nastaviti? ")){
                    predmeti[predmet].splice(index,1);
                    predmeti[predmet].push(a);
                    osvezi();
                }
            };
        }
        deo.appendChild(table);
        let napomenaTXT=document.createElement("textarea");//textarea
        deo.appendChild(napomenaTXT);
        napomenaTXT.placeholder="Napomena se nalazi ovde. ";
        napomenaTXT.value=napomene[predmet].text;
        napomenaTXT.cols=napomene[predmet].w;
        napomenaTXT.rows=napomene[predmet].h;
        /**/napomenaTXT.onkeydown=(Event)=>{
            napomene[predmet].text=predvidiBuduciTekst(napomenaTXT,Event);
            if(radi){
                sacuvaj();
            }
        }
        napomenaTXT.onmouseup=()=>{
           //alert(napomenaTXT.offsetWidth/napomenaTXT.cols+"_" +napomenaTXT.offsetHeight/napomenaTXT.rows);
            napomene[predmet].w=napomenaTXT.offsetWidth/7.4;
            napomene[predmet].h=napomenaTXT.offsetHeight/15.8;
            if(radi){
                sacuvaj();
            }
        };
        /*
        let save=document.createElement("button");
        save.textContent="Sačuvaj napomene";
        save.onclick=()=>{
            napomene[predmet]=napomenaTXT.value;
            if(radi){
                sacuvaj();
            }
        };
        deo.appendChild(save);
        */
        let ocene=[];
        for(let elem of predmeti[predmet]){
            ocene.push(elem.ocena);
            sveOcene.push(elem.ocena);
        }
        deo.appendChild(prosek(ocene));
        //alert(JSON.stringify(predmeti));
    }
    if(!(JSON.stringify(predmeti)==="{}")){
        elem.appendChild(prosek(sveOcene));
    }
}
function toPrint(){
    var sveOcene=[];
    var elem=document.body;//getElementById("view");
    elem.innerHTML="";
    for(let predmet in predmeti){
        let deo=document.createElement("fieldset");
        elem.appendChild(deo);
        let legenda=document.createElement("legend");
        legenda.textContent=predmet;
        deo.appendChild(legenda);
        deo.appendChild(document.createElement('br'));
        let table=document.createElement("table");
        table.border=1;
        //deo.appendChild(document.createElement('br'));
        let tabela=document.createElement("tbody");
        table.appendChild(tabela);
        tabela.innerHTML="<tr><th>Ocena</th><th>Povratna informacija</th></tr>";
        for(let index in predmeti[predmet]){
            let red=document.createElement("tr");
            tabela.appendChild(red);
            let ocena=document.createElement("td");
            red.appendChild(ocena);
            let napomena=document.createElement("td");
            red.appendChild(napomena);
            ocena.textContent=predmeti[predmet][index].ocena;
            ocena.style.color="white";
            ocena.style.backgroundColor=boja(predmeti[predmet][index].ocena);
            napomena.textContent=predmeti[predmet][index].napomena.replace("\\n","\n");
            napomena.style.color="white";
            napomena.style.backgroundColor=boja(predmeti[predmet][index].ocena);
        }
        deo.appendChild(table);
        let napomenaTXT=document.createElement("textarea");//textarea
        deo.appendChild(napomenaTXT);
        napomenaTXT.placeholder="Napomena se nalazi ovde. ";
        if(napomene[predmet]){
            napomenaTXT.value=napomene[predmet].text;
        }
        napomenaTXT.readOnly=true;
        napomenaTXT.cols=napomene[predmet].w;
        napomenaTXT.rows=napomene[predmet].h;
        /**/napomenaTXT.onkeydown=(Event)=>{
            napomene[predmet]=predvidiBuduciTekst(napomenaTXT,Event);
            if(radi){
                sacuvaj();
            }
        }
        let ocene=[];
        for(let elem of predmeti[predmet]){
            ocene.push(elem.ocena);
            sveOcene.push(elem.ocena);
        }
        deo.appendChild(prosek(ocene));
        //alert(JSON.stringify(predmeti));
    }
    elem.appendChild(prosek(sveOcene));
    //alert("Stisnite Ctr+P za štampanje. ");
    alert("Osvežite za povratak. ");
}
function prosek(data){
    var o=document.createElement("fieldset");
    var out=document.createElement('table');
    o.appendChild(out);
    var tabela=document.createElement('tbody');
    out.appendChild(tabela);
    var red=document.createElement('tr');
    tabela.appendChild(red);
    var polje1=document.createElement('td');
    red.appendChild(polje1);
    var polje2=document.createElement('td');
    red.appendChild(polje2);
    var l=document.createElement("label");
    polje1.appendChild(l);
    l.textContent="Prosek: ";
    var prosek=document.createElement('label');
    polje2.appendChild(prosek);
    //alert("call: "+JSON.stringify(data));
    if(JSON.stringify(data)==="[]"){//if(data.equals([])){
        var b="grey";
        prosek.textContent="NEMA PODATAKA";
    }else{
    var sum=(data)=>{
        var out=0;
        for(let elem of data){
            out+=elem;
        }
        return out;
    };
    var suma=sum(data);
    var duzina=data.length;
    var f=suma/duzina;
    prosek.textContent=obradi(f,na)+"("+Math.round(f)+")";
    b=boja(Math.round(f));
    }
    prosek.style.fontSize="3em";
    //prosek.style.color="white";
    //prosek.style.backgroundColor=b;
    prosek.style.color=b;
    var table2=document.createElement("table");
    table2.border=1;
    //o.appendChild(table2);
    var tabela2=document.createElement("tbody");
    table2.appendChild(tabela2);
    for(let x=1;x<=5;x++){
        let d=["jedinica","dvojaka","trojaka","četvoraka","petica"];
        let b=boja(x);
        
        let red=document.createElement("tr");
        tabela2.appendChild(red);
        let polje1=document.createElement("td");
        red.appendChild(polje1);
        let polje2=document.createElement("td");
        red.appendChild(polje2);
        polje1.textContent="broj "+d[x-1];
        polje1.style.color="white";
        polje1.style.backgroundColor=b;
        let i=count(data,x);
        polje2.textContent=i
        if(!(Number.isNaN(i/(suma/100)))){
            polje2.textContent+="("+obradi(i/(data.length/100),na)+"%)";
        }
        polje2.style.color="white";
        polje2.style.backgroundColor=b;
    }
    var red2=document.createElement("tr");
    var polje3=document.createElement("td");
    polje3.colSpan=2;
    red2.appendChild(polje3);
    polje3.appendChild(table2);
    tabela.appendChild(red2);
    return out;//return o;
}
function count(obj,val){
    var num=0;
    for(let value of obj){
        if(value===val){
            num++;
        }
    }
    return num;
}
function boja(f){
    switch(f){
        case 1:
            var b="red";
            break;
        case 2:
            var b="orange";
            break;
        case 3:
            var b="yellow";
            break;
        case 4:
            var b="lightgreen";
            break;
        case 5:
            var b="green";
            break;
        default:
            alert("Prosek nije odgovarajući. "+f);
    }
    return b;
}