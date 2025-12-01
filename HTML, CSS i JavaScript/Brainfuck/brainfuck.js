var brainfuck={
	memory:[0],
	pointer:0,
	set:false,
	m:function(){
		var out="";
		for(var c=0;c<this.memory.length;c++){
			if(!(c===0&&c===this.memory.length-1)){
				out+=", ";
			}
			out+=this.memory[this.pointer];
		}
		return out;
	},
	fixM:function(){
		if(this.memory[this.pointer]===undefined){
			this.memory[this.pointer]=0;
		}
	},
	execute:function(command){
		compiled="";
		var error=false;
		if(!this.set){
			alert("Podesite podešavanja pre prvog pokretanja. ");
			error=true;
		}
		if(!error){
			for(var pos=0;pos<command.length;pos++){
				switch(command[pos]){
					case "[":
						compiled+="while(this.memory[this.pointer]!=0){";
					case "]":
						compiled+="}";
					case ".":
						if(this.out){
							compiled+="alert(this.memory[this.pointer]);";
						}
						else{
							compiled+='alert(String.fromCharCode(this.memory[this.pointer]));';
						}
					case "<":
						compiled+="this.pointer++;this.fixM();";
					case ">":
						compiled+="this.pointer--;this.fixM();";
					case "+":
						compiled+="this.memory[this.pointer]++;";
					case "-":
						compiled+="this.memory[this.pointer]--;";
					case ",":
						if(this.inp){
							compiled+="this.memory[this.pointer]=parseInt(prompt());";
						}
						else{
							compiled+="this.memory[this.pointer]=prompt().charCodeAt();";
						}
					default:
						error=true;
						alert("Pronađena nepostojeća komanda na karakteru "+(pos+1)+". ");
						break
				}
			}
			if(!error){
				if(this.code){
					alert("Code: "+compiled);
				}
				if(this.mem){	
					alert("Memorija pre: "+this.m());
				}
				var bckp_memory=this.memory;
				var bckp_pointer=this.pointer;
				try{
					eval(compiled);
				}
				catch{
					if(confirn("U vašem prevedenom kodu se nalazi greška. Ne brinite, u ovom slučaju program može da uzme prethodnu verziju i biće kao da se ovo nij izvršilo. Da li želite da program to uradi? ")){
						this.memory=bckp_memory;
						this.pointer=bckp_pointer;
					}
				}
				if(this.mem){
					alert("Memorija posle: "+this.m());
				}
			}
		}
	},
	RESET:function(){
		this.memory=[0];
		this.pointer=0;
		alert("Resetovanje uspešno. ");
	}
}
addEventListener('load',function(){
	addEventListener('error',function(error){
		alert("Dogodila se greška. ");
	});
	var obj=Object.create(brainfuck);
	function set(){
		obj.inp=confirm("Kliknite 'OK' da biste koristi broj kao tip ulaza, a 'Cancel' za karakterni tip. ");
		obj.out=confirm("Kliknite 'OK' da biste koristi broj kao tip izlaza, a 'Cancel' za karakterni tip. ");
		obj.mem=confirm("Kliknite 'OK' da bi se prikazala memorija pre i posle izvršavanja koda, a 'Cancel' za suprotno. ");
		obj.code=confirm("Kliknite 'OK' da bi se prikazo kod pre izvršavanja, a 'Cancel' za suprotno. ");
		obj.set=true;
	}
	function view(){
	alert("Input: "+obj.inp+"\nOutput: "+obj.out+"\nMemory: "+obj.mem+"\nCode: "+obj.code);
	}
	document.getElementById('settings').addEventListener('click',set);
	document.getElementById('reset').addEventListener('click',function(){obj.RESET();});
	document.getElementById('view').addEventListener('click',view);
	document.getElementById('execute').addEventListener('click',function(){
		obj.execute(document.getElementById('code').value);
	});
});