this.addEventListener('load',function(){
Osobina.naKolikoZaokrugliti=2;
Osobina.duzina=500;
Osobina.sirina=200;

var oci=new Osobina("boja očiju");
oci.dodajSlucaj("svetle");
oci.dodajSlucaj("tamne");
oci.run();
var jezik=new Osobina("savijanje jezika");
jezik.dodajSlucaj("može");
jezik.dodajSlucaj("ne može");
jezik.dodajSlucaj("delimično može");
jezik.run();

//this.onerror=()=>{alert("ERROR");};
});