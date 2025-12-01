class Osobina{
    constructor(naziv){
        this.naziv=naziv;
        this.podaci={};
        this.grafik=document.createElement("div");
    }
    dodajSlucaj(naziv,broj=0){
        this.podaci[naziv]=broj;
    }
    suma(){
        var izlaz=0;
        for(let kljuc in this.podaci){
            izlaz+=this.podaci[kljuc];
        }
        return izlaz;
    }
    static obradi(num,x){
        if(isNaN(num)){
            return "NE MOŽE SE ODREDITI";
        }else{
        var e=10**x;
        var a=Math.round(num*e)/e;
        if(num===a){
            return a;
        }else{
            return "~"+a;
        }
        }
    }
    run(){
        var deo_za_ui=document.createElement("details");
        deo_za_ui.innerHTML="<summary>"+this.naziv+"</summary>";
        deo_za_ui.open=true;
        document.body.appendChild(deo_za_ui);
        var table=document.createElement("table");
        table.border=1;
        deo_za_ui.appendChild(table);
        var tabela=document.createElement("tbody");
        table.appendChild(tabela);
        tabela.innerHTML="<tr> <th>Naziv slučaja</th> <th>Broj</th> <th>Udeo</th> <th>Povećaj</th> <th>Smanji</th> </tr>";
        for(let kljuc in this.podaci){
            let red=document.createElement("tr");
            tabela.appendChild(red);
            let polje1=document.createElement("td");
            red.appendChild(polje1);
            let polje2=document.createElement("td");
            red.appendChild(polje2);
            let polje_udeo=document.createElement("td");
            polje_udeo.id=kljuc;
            red.appendChild(polje_udeo);
            let polje3=document.createElement("td");
            red.appendChild(polje3);
            let polje4=document.createElement("td");
            red.appendChild(polje4);
            polje1.textContent=kljuc;
            function osvezi(){
                polje2.textContent=this.podaci[kljuc];
                smanjiBtn.disabled=this.podaci[kljuc]===0
                for(let kljuc in this.podaci){
                    try{//moguće je da je interfejs u fazi ugrađivanja, i da nema svih elemenata
                    let polje_udeo=document.getElementById(kljuc);
                    polje_udeo.innerHTML="";
                    let procenatProgress=document.createElement("progress");
                    polje_udeo.appendChild(procenatProgress);
                    let procenatLbl=document.createElement("label");
                    polje_udeo.appendChild(procenatLbl);
                    procenatLbl.textContent="("+Osobina.obradi(this.podaci[kljuc]/this.suma()*100,Osobina.naKolikoZaokrugliti)+"%"+")";
                    procenatProgress.value=this.podaci[kljuc];
                    procenatProgress.max=this.suma();
                    }catch(e){}
                }
                this.crtajGrafik();
            }
            osvezi=osvezi.bind(this);
            let povecajBtn=document.createElement("button");
            polje3.appendChild(povecajBtn);
            povecajBtn.textContent="+";
            let smanjiBtn=document.createElement("button");
            polje4.appendChild(smanjiBtn);
            smanjiBtn.textContent="-";
            osvezi();
            povecajBtn.onclick=()=>{
                this.podaci[kljuc]++;
                osvezi();
            };
            smanjiBtn.onclick=()=>{
                this.podaci[kljuc]--;
                osvezi();
            };
        }
        //this.crtajGrafik();
        deo_za_ui.appendChild(this.grafik);
    }
    crtajGrafik(){
        this.grafik.innerHTML="Molimo sačekajte...";
        google.charts.load("current",{"packages":["corechart"]});
        google.charts.setOnLoadCallback(function(){
            var podaci=[["Naziv slučaja","Broj"]];
            for(let kljuc in this.podaci){
                podaci.push([kljuc,this.podaci[kljuc]]);
            }
            var tabela=new google.visualization.arrayToDataTable(podaci);
            var grafik=new google.visualization.PieChart(this.grafik);
            var opcije={"title":"Grafik za osobinu "+"'"+this.naziv+"'","width":Osobina.duzina,"height":Osobina.sirina};
            grafik.draw(tabela,opcije);
        }.bind(this));//bez bind-a this===undefined
    }
}
/*
this.addEventListener('load',function(){//postoji i veza na ovaj event u drugoj skripti, pa se ne moze dodeliti uz pomoc onload
    var radi_li=false;
    try{
        google;//vraća grešku ako ne postoji
        radi_li=true;
    }catch(e){}
    if(!radi_li){//ako nema veze
        document.body.innerHTML="<h1>Nema veze sa internetom! </h1>";
    }
});
*/
this.onerror=()=>{
    var body=document.body,style=body.style;//svako menjanje propertia i izvrsavanje funkcija nad referencom ili objektom od koga je potekao bice izvrseno nad oboje
    style.textAlign="center";body.innerHTML="<h1>Nema veze sa internetom! </h1>";};//npr. net::ERR_INTERNET_DISCONNECTED