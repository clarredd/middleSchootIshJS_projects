class Osoba{
	get MojiPodaci(){
		return[this.ime,this.prezime,this.naziv,this.naziv_str,this.naziv_num];
	}
	PrikaziMojePodatke(){
		alert("Ime: "+this.ime+
		"\nPrezime: "+this.prezime+
		"\nZvanje: "+this.zvanje+
		"\nNaziv: "+this.naziv+
		"\nnaziv_str: "+this.naziv_str+
		"\nnaziv_num: "+this.naziv_num);
	}
	static JeElement(array,element){
		var out=false;
		for(var x=0;x<array.length;x++){
			if(element===array[x]){
				out=true;
			}
		}
		return out;
	}
	static ProveriStaicku(data,zamena){
		if(!Osoba[data]){//if(Osoba[data]===undefined){
			this[data]=zamena;
		}
	}
	constructor(ime,prezime,zvanje,naziv){
		this.ime=ime;
		this.prezime=prezime;
		this.zvanje=zvanje;
		this.naziv_str=naziv;
		Osoba.ProveriStaicku("dataname",[]);
		Osoba.ProveriStaicku("datanumber",[]);
		if(!Osoba.JeElement(Osoba.dataname,naziv)){
			Osoba.dataname.push(naziv);
			Osoba.datanumber.push(0);
		}
		var num=Osoba.datanumber[Osoba.datanumber[Osoba.dataname.indexOf(naziv)]];
		this.naziv_num=num;
		this.naziv=naziv+'-'+num;
	}
}
var Marko=new Osoba("Marko","Jojic","Ja","Dete");
Marko.PrikaziMojePodatke();