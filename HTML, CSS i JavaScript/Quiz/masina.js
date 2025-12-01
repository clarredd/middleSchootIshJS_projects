function pokreni(){
	var podaci=JSON.parse(document.getElementById("komanda").value);
	var body=document.body;
	var code=body.innerHTML;
	code="<head><meta charset='utf-8'><title>Rezultati</title></head>";
	try{
		if(!podaci){
			throw new Exception();
		}
		for(let index=0;index<podaci.length;index++){
			
		}
	}catch(e){
		code+="<h1 style='color:red;'>Zahtev neogdovarajuć!</h1>";
	}
	code+="<a href='index.html'>Povratak</a>";
}