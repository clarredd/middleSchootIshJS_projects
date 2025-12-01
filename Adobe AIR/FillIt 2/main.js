function randint(a,b){
	return a+Math.round((b-a)*Math.random());
}
function initate(){
	var table=document.createElement("table");
	table.border="1";
	document.body.appendChild(table);
	var tabela=document.createElement("tbody");
	table.appendChild(tabela);
    for(var y=0;y<width;y++){
		var red=document.createElement("tr");
		tabela.appendChild(red);
		for(var x=0;x<height;x++){
			var polje=document.createElement("td");
			polje.id="polje_"+x+"_"+y;
			red.appendChild(polje);
			var kvadrat=document.createElement("div");
			kvadrat.id="kvadrat_"+x+"_"+y;
			polje.appendChild(kvadrat);
			
			switch(randint(0,2)){
				case 0:
					var boja="white";
					break;
				case 1:
					var boja="grey";
					break;
				case 2:
					var boja="black";
					break;
			}
			kvadrat.boja=boja;
			kvadrat.style.width=stranica;
			kvadrat.style.height=stranica;
			kvadrat.style.margin=okvir;
		}
	}
	
	this.onkeyup=klik;
	popraviBoje();
	pokaziOdabranog();
}
function uradiZaSvaPolja(funct){
	for(var y=0;y<width;y++){
		for(var x=0;x<height;x++){
			var polje=document.getElementById("polje_"+x+"_"+y);
			var kvadrat=document.getElementById("kvadrat_"+x+"_"+y);
			
			funct(polje,kvadrat,x,y);
		}
	}
}
function pokaziOdabranog(){
	uradiZaSvaPolja(function(polje/*,kvadrat,x,y*/){
		//polje.style.borderStyle="none";
		polje.style.backgroundColor="white";
	});
	uradiZaSvaPolja(function(polje,kvadrat,x,y){
		if(x===pointX&&y===pointY){
			//polje.style.borderStyle="solid";
			polje.style.backgroundColor="green";
		}
	});
}
function klik(e){
	var kliknutaStrelica=true;
	switch(e.which){
		case 38://ArrowUp
			if(pointY===0){
				return;
			}
			pointY--;
			break;
		case 40://ArrowDown
			if(pointY===height-1){
				return;
			}
			pointY++;
			break;
		case 37://ArrowLeft
			if(pointX===0){
				return;
			}
			pointX--;
			break;
		case 39://ArrowRight
			if(pointX===width-1){
				return;
			}
			pointX++;
			break;
		default:
			kliknutaStrelica=false;
	}
	if(kliknutaStrelica){
		var elem=document.getElementById("kvadrat_"+pointX+"_"+pointY);
		switch(elem.boja){
			case "white":
				elem.boja="grey";
				break;
			case "grey":
				elem.boja="black";
				break;
			case "black":
				elem.boja="white";
		}
		pokaziOdabranog();
		popraviBoje();
		proveriPobeda();
	}
}
function popraviBoje(elem){
	uradiZaSvaPolja(function(polje,kvadrat/*,x,y*/){
			kvadrat.style.backgroundColor=kvadrat.boja;
		}
	);
}
function proveriPobeda(){
	proveriPobeda_data={crno:false,belo:false,sivo:false};
	uradiZaSvaPolja(function(polje,kvadrat/*,x,y*/){
		switch(kvadrat.boja){
			case "black":
				proveriPobeda_data.crno=true;
				break;
			case "white":
				proveriPobeda_data.belo=true;
				break;
			case "grey":
				proveriPobeda_data.sivo=true;
		}
	});
	if(count([proveriPobeda_data.crno,proveriPobeda_data.belo,proveriPobeda_data.sivo],true)===1){
		alert("Pobedili ste! ");
		location.reload();//osvezava stranicu
	}
}
var proveriPobeda_data;
function count(array,elem){
	var number=0;
	for(var index in array){
		var iter=array[index];
		if(iter===elem){
			number++;
		}
	}
	return number;
}

var stranica="10px";
var okvir="10px";
var width=15,height=15;
var pointX=randint(0,width-1);
var pointY=randint(0,height-1);
this.onload=initate;//startup metoda