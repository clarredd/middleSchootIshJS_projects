var HTTP=require("http");
var URL=require("url");
var FS=require("fs");

function randint(a,b){
	return a+Math.round(Math.random()*(b-a));
}
function noviBrojevi(){
	var srecniBrojevi=[];
	var nesrecniBrojevi=[];
	
	for(let index=0;index<randint(1,20);index++){
		let broj=randint(1,100);
		if(srecniBrojevi.includes(broj)){
			index--;//ponavlja se
		}else{
			srecniBrojevi.push(broj);
		}
	}
	
	for(let index=0;index<randint(1,20);index++){
		let broj=randint(1,100);
		if(nesrecniBrojevi.concat(srecniBrojevi).includes(broj)){
			index--;//ponavlja se
		}else{
			nesrecniBrojevi.push(broj);
		}
	}
	
	return {srecniBrojevi:srecniBrojevi,nesrecniBrojevi:nesrecniBrojevi};
}
function datum(){
	var vreme=new Date();
	return vreme.getDate()+"."+vreme.getMonth()+"."+vreme.getFullYear()+".";
}

HTTP.createServer(function (req,res){
	var url=req.url;
	res.writeHead(200,{"Content-type":"text/html"});
	var urlData=URL.parse(url,true);
	switch(urlData.pathname){
		case "/obrada":
			FS.readFile("podaci.json",function(err,data){
			var request=urlData.query;
			var ime=request.ime;
			var srecniBrojevi,nesrecniBrojevi;
			var podaci=JSON.parse(data);
			var vreme=datum();
			var dodajNoveBrojeve=function(){
				var brojevi=noviBrojevi();
				srecniBrojevi=brojevi.srecniBrojevi;
				nesrecniBrojevi=brojevi.nesrecniBrojevi;
				podaci[ime][vreme]={srecniBrojevi:srecniBrojevi,nesrecniBrojevi:nesrecniBrojevi};
				FS.writeFile("podaci.json",JSON.stringify(podaci),function(err){});
			};
			
			if(ime in podaci){
				if(vreme in podaci[ime]){
					srecniBrojevi=podaci[ime][vreme].srecniBrojevi;
					nesrecniBrojevi=podaci[ime][vreme].nesrecniBrojevi;
				}else{
					dodajNoveBrojeve();
				}
			}else{
				podaci[ime]={};
				dodajNoveBrojeve();
				
			}
			
			res.write("<head><title>Cao, "+request.ime+"!</title></head>");
			res.write("<body>");
			res.write("<h1>Brojevi za ime "+ime+"</h1><br><br>");
			res.write("<p>Tvoji srecni brojevi su: ");
			for(let broj of srecniBrojevi){
				res.write(broj+" ");
			}
			res.write("</p>");
			res.write("<p>Tvoji nesrecni brojevi su: ");
			for(let broj of nesrecniBrojevi){
				res.write(broj+" ");
			}
			res.write("</p><br><br>");
			res.write("<p>Danas ti je ");	
			switch(JSON.stringify([srecniBrojevi.length<nesrecniBrojevi.length,srecniBrojevi.length>nesrecniBrojevi.length])){
				case "[true,false]":
					res.write("los");
					break;
				case "[false,true]":
					res.write("sjajan");
					break;
				case "[false,false]":
					res.write("OK");
					break;
			}
			res.write(" dan. </p><br><br>");
			res.write("<a href='/'>Povratak</a>");
			res.write("</body>");
			res.end();
			});
			break;
		case "/":
			res.write("<form action='obrada' method='get'><input type='text' placeholder='Unesite Vase ime. ' name='ime'><br><br>"+
			"<input type='submit' value='Nastavi'></form>");
			res.end();
			break;
		default:
			res.write("<h1 style='color:red;'>Pogresno ime stranice. </h1>");
			res.end();
	}
}).listen(8080);