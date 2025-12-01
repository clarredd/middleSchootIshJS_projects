/*
var tajmer={
	reload:function(){
		this.minuti_prikaz.textContent=this.minuti;
		this.sekunde_prikaz.textContent=this.sekunde;
	},
	fix:function(){
		this.minuti=Math.floor(this.vreme/60);
		this.sekunde=this.vreme-(this.minuti*60);
		this.reload();
	},
	reset_:function(){
		if(!this.minuti_prikaz===undefined && !this.sekunde_prikaz===undefined && !this.dugme===undefned){
			var min_id=this.minuti_prikaz.getAttribute('id');
			var sec_id=this.sekunde_prikaz.getAttribute('id')
			var btn_id=this.dugme.getAttribute('id');
			this.reset(min_id,sec_id,btn_id);
		}
		else{
			alert("reset_: Nema podataka. ");
		}
	},
	reset:function(minuti,sekunde,dugme_id){
		this.minuti_prikaz=document.getElementById(minuti);
		this.sekunde_prikaz=document.getElementById(sekunde);
		this.dugme=document.getElementById(dugme_id);
		if(this.dugme===undefined){
			alert("reset: Dugme nije podeseno. ");
		}
		else{
			this.dugme.addEventListener('click',this.set);
			this.dugme.textContent="Kliknite za pocetak. ";
		}
		this.vreme=0;
		this.t=0;
		this.fix();
	},
	start:function(){
		while(!this.vreme<=0){
			setTimeout(function(){},1000);
			this.vreme--;
			this.fix();
		}
		switch(this.t){
			case 60*5:
				this.t=60*20;
			case 60*20:
				this.t=60*5;
			default:
				alert("start: Neocekivana vrednost kao duzina tajmera. ");
		}
	},
	soundplay:function(){
		this.speaker.stop();
		this.speaker.play();
	},
	set:function(){
		if(this.dugme===undefined){
			alert("set: Dugme nije podeseno. ");
		}
		else{
			this.dugme.removeEventListener('click',this.set);
			this.dugme.textContent="-----";
			this.vreme=this.t;
			this.fix();
			this.start();
			this.dugme.textContent="Kliknite za nastavak. ";
			this.dugme.addEventListener('click',clearInterval);
			setInterval(this.soundplay,100);
			this.dugme.removeEventListener('click',clearInterval);
			this.dugme.textContent="Kliknite za pocetak. ";
			this.dugme.addEventListener('click',this.set);
		}
	}
}
addEventListener('load',function(){
	var btn=document.getElementById("dugme");
	mojtajmer=Object.create(tajmer);
	mojtajmer.speaker=new Audio('beep.mp3');
	mojtajmer.reset("minuti","sekunde","dugme");
	mojtajmer.t=20*5;
}
);
*/
class Tajmer{
	constructor(dugme_id,minuti_id,sekunde_id,speaker){
		this.dugme=document.getElementById(dugme_id);
		this.minuti_prikaz=document.getElementById(minuti_id);
		this.sekunde_prikaz=document.getElementById(sekunde_id);
		this.beeper=speaker;
	}
	osvezi_prikaz(t){
		var sekunde=t%60;
		var minuti=t-sekunde*60;
		this.minuti_prikaz=minuti;
		this.sekunde_prikaz=sekunde;
	}
	beep(){
		alert(JSON.stringify(this.beeper));
		this.beeper.stop();
		this.beeper.start();
	}
	pokreni(sekunde,pocetna_poruka){
		this.dugme.textContent=pocetna_poruka;
		this.dugme.onclick=function(){
			this.dugme.textContent="-----";
			this.dugme.onclick=function(){};
			while(sekunde>0){
				this.osvezi_prikaz(sekunde);
				setTimeout(function(){},1000);
				sekunde--;
			}
			this.beep();
		}.bind(this);
	}
}
class SpecificniTajmer extends Tajmer{
	constructor(dugme_id,minuti_id,sekunde_id,speaker){
		super(dugme_id,minuti_id,sekunde_id,speaker);
		this.poruka="Kliknite za početak. ";
		this.vreme=60*20;
		this.start();
	}
	start(){
		this.pokreni(this.vreme,this.poruka);
		switch(this.vreme){
			case 60*20:
				this.vreme=5*60;
				break;
			case 60*5:
				this.vreme=60*20;
				break;
		}
		this.poruka="Kliknite za nastavak. ";
		this.start();
	}
}
this.onload=function(){
	this.onerror=function(){alert("ERROR");};
	var mojTajmer=new SpecificniTajmer("dugme","minuti","sekunde",new Audio("beep.mp3"));
	mojTajmer.start();
};