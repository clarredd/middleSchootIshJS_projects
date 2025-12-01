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
	var spike1=new component("red",0,0,500,50,0);
	var spike2=new component("red",0,400,500,50,0);
	//potrebno je dodati osvezivanje spike-ova u interval jer se u njemu camvas prazni pa iako se spike-ovi ne menjaju potrebno je osvezivanje
	var gamer=new component("green",50,175,50,50,nasumicno());
	var interval=setInterval(function(){//glavna metoda za osvezavanje
		isprazniKanvas(document.getElementById("kanvas"));
		gamer.osvezi(ctx);
		spike1.osvezi(ctx);
		spike2.osvezi(ctx);
		score+=0.01;
		document.getElementById("score").textContent=Math.round(score);		
		if((gamer.donjaIvica>=spike2.gornjaIvica)||(gamer.gornjaIvica<=spike1.donjaIvica)){
			clearInterval(interval);
			alert("THE END");
		}
	},1);
	this.onkeydown=function(){
		gamer.gravitacija*=-1;
	};
	this.onkeyup=function(){
		gamer.gravitacija=nasumicno();
	};
}
function isprazniKanvas(canvas){
	canvas.getContext("2d").fillStyle="white";
	canvas.getContext("2d").fillRect(0,0,canvas.width,canvas.height);
}

function randint(a,b){
	return Math.round(Math.random*(b-a)+a);
}
function nasumicno(){
	var pozitivanIliNegativan=1;
	if(randint(0,1)){
		pozitivanIliNegativan*=-1;
	}
	return Math.random()+1*pozitivanIliNegativan;
}