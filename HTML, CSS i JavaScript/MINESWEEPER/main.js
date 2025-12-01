addEventListener("load",function(){
	var data=[];
	for(let y=0;y<height;y++){
		let niz=[];
		data.push(niz);
		for(let x=0;x<width;x++){
			niz.push(Math.random()<=verovatnoca_bombe);
		}
	}
	//alert(JSON.stringify(data));
	var buttons=[];
	var fields=[];
	var tabela=document.getElementById("tabela");
	for(let y=0;y<height;y++){
		let red=document.createElement("tr");
		let red_samo_dugmica=[];
		buttons.push(red_samo_dugmica);
		let red_samo_polja=[];
		fields.push(red_samo_polja);
		tabela.appendChild(red);
		for(let x=0;x<width;x++){
			//let a=true;
			let polje=document.createElement("td");
			red_samo_polja.push(polje);
			red.appendChild(polje);
			let polje_za_igru=document.createElement("button");
			red_samo_dugmica.push(polje_za_igru);
			polje_za_igru.textContent="?";
			//polje_za_igru.disabled=data[y][x];
			polje_za_igru.addEventListener("click",function(){
				//alert("x: "+x+" "+"y: "+y);
				//if(!lost){
				/*
				if(a){
					alert("clicked");
				}
				*/
				if(data[y][x]){
					for(let y=0;y<height;y++){
						for(let x=0;x<width;x++){
							if(data[y][x]/*&&fields[y][x].childNodes[0]!==undefined*/){
								fields[y][x].removeChild(buttons[y][x]);
								fields[y][x].textContent="*";
								fields[y][x].style.color="red";
							}else{
								if(fields[y][x].childNodes[0]!==undefined){
									buttons[y][x].disabled=true;
									//fields[y][x].childNodes[0].disabled=true;
								}
							}
						}
					}
					//alert("YOU LOST");
					//lost=true;
				}else{
					let getAt=function(x,y){
						if(data[y]===undefined){
							return false;
						}else if(data[y][x]===undefined){
							return false;
						}else{
							return data[y][x];
						}
					};
					let toNumber=function(bool){
						if(bool){
							return 1;
						}
						else{
							return 0;
						}
					};
					let brojBombiPoredPolja=function(x,y){
						return (
							toNumber(getAt(x-1,y-1))+
							toNumber(getAt(x,y-1))+
							toNumber(getAt(x+1,y-1))+
							toNumber(getAt(x-1,y))+
							toNumber(getAt(x+1,y))+
							toNumber(getAt(x-1,y+1))+
							toNumber(getAt(x,y+1))+
							toNumber(getAt(x+1,y+1))
						);
					};
					let getButtonAt=function(x,y){
						if(buttons[y]===undefined){
							return null;
						}else if(buttons[y][x]===undefined){
							return null;
						}else{
							return buttons[y][x];
						}
					};
					//polje.textContent="OK";
					polje.textContent=brojBombiPoredPolja(x,y).toString();
					if(brojBombiPoredPolja(x,y)===0){
						if(getButtonAt(x-1,y-1)!==null){
							getButtonAt(x-1,y-1).click();
						}
						if(getButtonAt(x,y-1)!==null){
							getButtonAt(x,y-1).click();
						}
						if(getButtonAt(x+1,y-1)!==null){
							getButtonAt(x+1,y-1).click();
						}
						if(getButtonAt(x-1,y)!==null){
							getButtonAt(x-1,y).click();
						}
						if(getButtonAt(x+1,y)!==null){
							getButtonAt(x+1,y).click();
						}
						if(getButtonAt(x-1,y+1)!==null){
							getButtonAt(x-1,y+1).click();
						}
						if(getButtonAt(x,y+1)!==null){
							getButtonAt(x,y+1).click();
						}
						if(getButtonAt(x+1,y+1)!==null){
							getButtonAt(x+1,y+1).click();
						}
					}
					//polje.appendChild(polje_za_igru);
					let pobeda=false;
					let first=true;
					for(let y=0;y<height;y++){
						for(let x=0;x<width;x++){
							//alert(fields[y][x]);
							if(first){
								pobeda=(fields[y][x].childNodes[0]!==buttons[y][x]||data[y][x]);
							}else{
								if(pobeda){
									pobeda=(fields[y][x].childNodes[0]!==buttons[y][x]||data[y][x]);
								}
							}
							first=false;
						}
					}
					if(pobeda){
						//alert("Pobedili ste");
						for(let y=0;y<height;y++){
							for(let x=0;x<width;x++){
								if(data[y][x]){
									fields[y][x].removeChild(buttons[y][x]);
									fields[y][x].textContent="*";
									fields[y][x].style.color="red";
								}
							}
						}
					}
				}
				//a=false;
				//}
			});
			polje_za_igru.addEventListener("contextmenu",function(e){
				polje_za_igru.textContent=polje_za_igru.textContent==="?"?"*":"?";
				e.preventDefault();
			});
			polje.appendChild(polje_za_igru);
		}
	}
	//alert(JSON.stringify(fields));
	//alert(JSON.stringify(buttons));
});

var width=10,height=10;
//var lost=false;
var verovatnoca_bombe=.3;