function includes(obj,key){
    var out=false;
    for(let k in obj){
        out|=k===key
    }
    return out;
}
class User{
    constructor(name,pass){
        this.Username=name;
        this.Password=pass;
        this.Ocene={};
        this.PodaciOKliktanju={};
        this.PodaciONapomenama={};
        this.initate();
    }
    DodajPredmet(ime){
        this.Ocene[ime]=[];
        this.PodaciOKliktanju[ime]=false;
        this.PodaciONapomenama[ime]={text:"",w:20,h:5};
    }
    _DodajPredmet(){
        var predmet=prompt("Unesite ime novog predmeta. ");
        if(predmet){
            if(includes(this.data,predmet)){
                alert("Traženi predmet već postoji. ");
                this._DodajPredmet();
            }else{
                this.DodajPredmet(predmet);
                this.osvezi();
            }
        }
    }
    ObrisiPredmet(predmet){
        delete this.Ocene[predmet];
        delete this.PodaciONapomenama[predmet];
        delete this.PodaciOKliktanju[predmet];
    }
    _ObrisiPredmet(predmet){
        if(confirm("Da li digurno želite da obrišete predmet '"+predmet+"'? Nastaviti? ")){
            this.ObrisiPredmet(predmet);
            this.osvezi();
        }
    }
    DodajOcenu(predmet,ocena,napomena){
        this.Ocene[predmet].push({ocena:ocena,napomena:napomena});
    }
    _DodajOcenu(predmet){
        var ocena=prompt("Unesite ocenu koja će biti dodata kod predmeta '"+predmet+"'. ");
        if(ocena){
            let napomena=prompt("Unesite napomenu. ");
            if(napomena){
                this.DodajOcenu(predmet,parseInt(ocena),napomena);
                this.osvezi();
            }
        }
    }
    ObrisiOcenu(predmet,index){
        this.Ocene[predmet].splice(index,1);
    }
    _ObrisiOcenu(predmet,index){
        var a=this.Ocene[predmet][index];
        if(confirm("Da li sugurno želite da obrišete ocenu '"+a.ocena+"' pod napomenom '"+a.napomena+"' kod predmeta '"+predmet+"'? Nastaviti? ")){
            this.ObrisiOcenu(predmet,index);
        }
    }
    PremestiNaVrh(predmet,index){
        var ocena=this.Ocene[predmet][index];
        this.Ocene[predmet].splice(index,1);
        this.Ocene[predmet]=[ocena].concat(this.Ocene[predmet]);
    }
    _PremestiNaVrh(predmet,index){
        var a=this.Ocene[predmet][index];
        if(confirm("Da li sigurno želite da premestite ocenu '"+a.ocena+"' pod napomenom '"+a.napomena+"' pod predmetom '"+predmet+"' na vrh? Nastaviti? ")){
            this.PremestiNaVrh(predmet,index);
        }
    }
    PremestiNaDno(predmet,index){
        var ocena=this.Ocene[predmet][index];
        this.Ocene[predmet].splice(index,1);
        this.Ocene[predmet].push(ocena);
    }
    _PremestiNaDno(predmet,index){
        var a=this.Ocene[predmet][index];
        if(confirm("Da li sigurno želite da premestite ocenu '"+a.ocena+"' pod napomenom '"+a.napomena+"' pod predmetom '"+predmet+"' na dno? Nastaviti? ")){
            this.PremestiNaDno(predmet,index);
        }
    }

    osvezi(elem=this.view,entry="<legend>Predmeti</legend>"){
        this.window.show();
        elem.innerHTML=entry;
        var sveOcene=[];
        for(let predmet in this.Ocene){
            let deo=document.createElement("details");
            let legenda=docuemnt.createElement("legend");
            legenda.textContent=predmet;
            deo.appendChild(legenda);
            let obrisiPredmet=document.createElement("button");
            obrisiPredmet.onclick=()=>{this._ObrisiPredmet(predmet);};
            deo.appendChild(obrisiPredmet);
            let dodajOcenu=document.createElement("button");
            dodajOcenu.onclick=()=>{this._DodajOcenu(predmet);};
            let table=document.createElement("table");
            deo.appendChild(table);
            let tabela=document.createElement("tbody");
            table.appendChild(tabela);
            tabela.innerHTML="<tr><th>Ocena</th><th>Povratna informacija</th><th>Obriši</th><th>Premesti na vrh</th><th>Ptemesti na dno</th></tr>";
            let ocene=[];
            for(let index in this.Ocene[predmet]){
                let red=document.createElement("tr");
                tabela.appendChild(red);
                let polje1=document.createElement("td");
                red.appendChild(polje1);
                let polje2=polje1;
                red.appendChild(polje2);
                let polje3=polje2;
                red.appendChild(polje3);
                let polje4=polje3;
                red.appendChild(polje4);
                let polje5=polje4;
                red.appendChild(polje5);

                let informacija=this.Ocene[predmet][index];
                ocene.push(informacija.ocena);
                sveOcene.push(informacija.ocena);
                let boja=super.boja(informacija.ocena);

                let ocena=document.createElement("label");
                ocena.textContent=informacija.ocena;
                ocena.style.color="white";
                ocena.style.backgroundColor=boja;
                polje1.appendChild(ocena);
                let napomena=ocena;
                napomena.textContent=informacija.napomena;
                polje2.appendChild(napomena);
                let obrisiOcenu=document.createElement("button");
                obrisiOcenu.textContent="Obriši";
                obrisiOcenu.style=ocena.style;
                obrisiOcenu.onclick=()=>{this._ObrisiOcenu(preedmet,index)};
                polje3.appendChild(obrisiOcenu);
                let premestiNaVrh=obrisiOcenu;
                premestiNaVrh.textContent="Premesti na vrh";
                premestiNaVrh.onclick=()=>{this._PremestiNaVrh(predmet,index);};
                polje4.appendChild(premestiNaVrh);
                let premestiNaDno=premestiNaVrh;
                premestiNaDno.textContent="Premesti na dno";
                premestiNaDno.onclick=()=>{this._PremestiNaDno(predmet,index);};
                polje5.appendChild(premestiNaDno);
            }
            deo.appendChild(super.prosek(ocene));
        }
        elem.appendChild(super.prosek(sveOcene));
    }
    static boja(broj){
        var boja;
        switch(broj){
            case 1:
                boja="red";
                break;
            case 2:
                boja="orange";
                break;
            case 3:
                boja="yellow";
                break;
            case 4:
                boja="lightgreen";
                break;
            case 5:
                boja="green";
                break;
        }
        return boja;
    }
    static prosek(data){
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
            function obradi(num,x){
                var e=10**x;
                var a=Math.round(num*e)/e;
                if(num===a){
                    return a;
                }else{
                    return "~"+a;
                }
            }
            prosek.textContent=obradi(f,na)+"("+Math.round(f)+")";
            b=this.boja(Math.round(f));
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
    initate(){
        this.window=open("about:blank");
        var elem=this.window.body;

        var dodajPredmet=document.createElement("button");
        dodajPredmet.onclick=this._DodajPredmet;
        elem.appendChild(dodajPredmet);
        this.view=document.createElement("fieldset");
        var legenda=document.createElement("legend");
        legenda.textContent="Prikaz";
        this.view.appendChild(legenda);
        elem.appendChild(this.view);

        elem.hide();
    }
}