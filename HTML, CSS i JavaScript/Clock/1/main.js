class component{
	constructor(boja,x,y,duzina,sirina,gravitacija,uraditiPrilikomOsvezivanja=function(){}){
		this.boja=boja;
		this.x=x;
		this.y=y;
		this.duzina=duzina;
		this.sirina=sirina;
		this.gravitacija=gravitacija;
		this.uraditiPrilikomOsvezivanja=uraditiPrilikomOsvezivanja;//.bind(this); ne mora
	}
	osvezi(ctx){
		ctx.fillStyle=this.boja;
		ctx.fillRect(this.x,this.y,this.duzina,this.sirina);
		this.y+=this.gravitacija;
		this.uraditiPrilikomOsvezivanja();
	}
	get donjaIvica(){
		return this.y+this.sirina;
	}
	get desnaIvica(){
		return this.x+this.duzina;
	}
	get gornjaIvica(){
		return this.y;
	}
	get levaIvica(){
		return this.x;
	}
}
this.onload=function(){
	var score=0;
	var ctx=document.getElementById("kanvas").getContext("2d");
	var spike1=new component("red",0,0,500,200,0.1,function(){
		//alert(Math.round(this.y*10)/10);
		this.gravitacija*=-1;//isti smisao kao i u sledecoj metodi
		switch(Math.round(this.y*10)/10){//greske u racunjanju: 0.10000000043
			case 0:
				break;
			case 200:
				break;
			default:
				this.gravitacija*=-1;//takodje
		}
	});
	var spike2=new component("red",0,300,500,200,spike1.gravitacija,function(){
		score++;//pogledaj na sledeci komentar
		gamer.gravitacija*=-1;//nije bitno koji spajk radi ovo
		this.gravitacija*=-1;
		switch(Math.round(this.y*10)/10){//greske u racunjanju: 300.10000000043
			case 300:
				break;
			case 500: 
				break;
			default:
				score--;//Ako se pomeranje nije desilo, mora se stanje vratiti natrag. Nije bitno koji spike vrsi promenu skora, jer se oba pomeraju istovremeno, ali ako bi oba to radili, score bi se menjao za 2(a to i se resilo deljenjem za dva u glavnog ,metodi za osvezivanje
				gamer.gravitacija*=-1//-----------------------||-----------------------
				this.gravitacija*=-1//-------||---------
		}
	});
	var gamer_pocetna_gravitacija=0.23;
	var gamer=new component("green",50,225,50,50,gamer_pocetna_gravitacija);
	var interval=setInterval(function(){//glavna metoda za osvezavanje
		isprazniKanvas(document.getElementById("kanvas"));
		spike1.osvezi(ctx);
		spike2.osvezi(ctx);
		gamer.osvezi(ctx);
		document.getElementById("score").textContent=score;		
		if((gamer.donjaIvica>=spike2.gornjaIvica)||(gamer.gornjaIvica<=spike1.donjaIvica)){
			clearInterval(interval);
			alert("THE END");
		}
	},1);
	//var umanjenost=4;
	this.onkeydown=function(e){
		if(!(e.key==="F5")){//jer je F5 komanda za osvezavanje stranice
			//gamer.gravitacija=-gamer.gravitacija/umanjenost;
			if(gamer.gravitacija>0){
				gamer.y-=2;
			}else{
				gamer.y+=2;
			}
		}
	};
	/*
	this.onkeyup=function(e){
		if(!(e.key==="F5")){//takodje
			//gamer.gravitacija=-gamer.gravitacija*umanjenost;
			gamer.gravitacija=gamer_pocetna_gravitacija;
		}
	};
	*/
}
function isprazniKanvas(canvas){
	canvas.getContext("2d").fillStyle="white";
	canvas.getContext("2d").fillRect(0,0,canvas.width,canvas.height);
}