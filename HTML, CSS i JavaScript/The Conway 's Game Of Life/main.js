function ucitaj(duzina,sirina){
	var table=document.createElement("table");
	table.style.borderCollapse="separate";
	table.style.borderSpacing="0px";
	var tabela=document.createElement("table");
	table.appendChild(tabela);
	for(let x=0;x<duzina;x++){
		let red=document.createElement("tr");
		for(let y=0;y<sirina;y++){
			let elem=document.createElement("div");
			elem.dataset.ukljucen="ne";
			elem.onclick=function(){
				switch(elem.dataset.ukljucen){
					case "da":
						elem.dataset.ukljucen="ne";
						elem.style.backgroundColor="white";
						break;
					case "ne":
						elem.dataset.ukljucen="da";
						elem.style.backgroundColor="black";
						break;
				}
			};
			elem.style.width="5px";
			elem.style.height=elem.style.width;
			//elem.style.display="block";
			
			let polje=document.createElement("td");
			polje.appendChild(elem);
			red.appendChild(polje);
		}
		tabela.appendChild(red);
	}
	document.body.appendChild(table);
}

this.onload=function(){
	ucitaj(100,100);
};