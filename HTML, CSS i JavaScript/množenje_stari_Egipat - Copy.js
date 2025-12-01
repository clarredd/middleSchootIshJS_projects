/*var max=function(array){
	var output=1;
	for(var n=0;n<array.length;n++){
		if(array[n]>output){
			output=array[n];
		}
	}
	return output;
}*/
var PoslednjiElement=function(data){
	return data[data.length-1];
}
var PotrebanNiz=function(tonum){
	var output=[1];
	while(PoslednjiElement(output)<tonum){
		output.push(PoslednjiElement(output)*2);
		}
	if(PoslednjiElement(output)>tonum){
		output.pop();
	}
	return output;
}
var rastavi=function(num){
	var output=[];
	for(var n=num;n>0;n-=PoslednjiElement(output)){
		output.push(PoslednjiElement(PotrebanNiz(n)));
	}
	return output;
}
var contains=function(element,array){
	var output=false;
	for(var m=0;m<array.length;m++){
		if(element===array[m]){
			output=true;
		}
	}
	return output;
}
var EgipatskiPomnozi=function(num1,num2){
	var pomocna=[];
	var pomoc0=rastavi(num1);
	var pomoc1=PotrebanNiz(num1);
	for(var n=0;n<pomoc1.length;n++){
		if(contains(pomoc1[n],pomoc0)){
			pomocna.push([pomoc1[n],pomoc1[n]*num2,true]);
		}
		else{
			pomocna.push([pomoc1[n],pomoc1[n]*num2,false]);
		}
	}
	//ISPISIVANJE
	var forprint="";
	for(var p=0;p<pomocna.length;p++){
		forprint+=pomocna[p][0]+" "+pomocna[p][1]+" "+pomocna[p][2]+"\n";
	}
	Echo(forprint);
	//PRVA PROCEDURA GOTOVA
	var result=0;
	for(var i=0;i<pomocna.length;i++){
		if(pomocna[i][2]){
			result+=pomocna[i][1];
		}
	}
	return result;
}
/*var tacno1=true;
var tacno2=true;
while(tacno1){
	var prvi=prompt("Unesite prvi cinilac. ");
	tacno1=false;
	if(prvi==NaN){
		tacno1=true;
	}
}
while(tacno2){
	var drugi=prompt("Unesite drugi cinilac. ");
	tacno2=false;
	if(drugi==NaN){
		tacno2=true;
	}
}*/
var prvi=console.readline("Unesite prvi cinilac. (Int Type) ");
var drugi=console.readline("Unesite drugi cinilac. (Int Type) ");
Echo(EgipatskiPomnozi(prvi,drugi));