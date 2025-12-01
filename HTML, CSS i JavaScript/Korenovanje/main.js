function askInt(quest){
	var number="";
	function validanLiJe(){
		return parseInt(number)||number==="0"||number===null;
	}
	while(!validanLiJe()){
		number=prompt(quest);
		if(!validanLiJe()){
			alert("Unešena vrednost nije broj. ");
		}
	}
	return parseInt(number);//ako je number null i izlaz je null
}

function korenuj(broj,koren,brojCifara){
	var podeliCelobrojno=(a,b)=>Math.floor(a/b);
	
	var rezultat="";
	var stepenDesetice=0;
	while(!(podeliCelobrojno(broj,(10**(stepenDesetice+1)))===0)){
		stepenDesetice++;
	}
	//alert(stepenDesetice);
	while(!(stepenDesetice===-brojCifara)){
		let novaCifra=0;
		while(!((parseFloat(rezultat+(novaCifra+1))**koren)>broj)){
			novaCifra++;
		}
		rezultat+=novaCifra;
		if(stepenDesetice===0&&brojCifara>0){
			rezultat+=".";
		}
		stepenDesetice--;
	}
	
	return rezultat;
}

this.onload=function(){
	document.getElementById("dugme").onclick=function(){
		var broj=askInt("Unesite broj iz kojeg vadimo koren. ");
		if(broj){
			var koren=askInt("Unesite broj koji označava koji koren vadimo. ");
			if(koren){
				var uradjenPoslednjiUnos=false;
				while(!uradjenPoslednjiUnos){
					uradjenPoslednjiUnos=true;
					var brojCifara=askInt("Unesite broj cifara posle zareza. ");
					if(brojCifara||brojCifara===0){
						if(brojCifara<0){
							uradjenPoslednjiUnos=false;
							alert("Broj cifara ne sme biti manji od 0. ");
						}else{
							alert(korenuj(broj,koren,brojCifara));
						}
					}
				}
			}
		}
	};
	this.onerror=function(e){
		alert("Greška "+e.message);
	};
}