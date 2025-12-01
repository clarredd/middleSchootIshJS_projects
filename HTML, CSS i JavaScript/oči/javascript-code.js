var beep=function(){
	speaker.play();
}
var tik=function(n){
	var v=n%60;
	secs.innerHTML=v.toString();
	var i=(n-v)/60;
	minu.innerHTML=i.toString();
}
var tajmer=function(s){
	var n=s;
	tik(n);
	while(n>0){
		window.setTimeout(function(){clearTimeout();n--;tik(n);},1);
	}
}
var code=function(){
	minu=document.getElementById("minuti");
	secs=document.getElementById("sekunde");
	btn.removeEventListener('click',onStart);
	tajmer(60*20);
	btn.innerHTML="Klikni za nastavak";
	btn.addEventListener('click',function(){clearInterval();});
	speaker=new Audio('beep.mp3');
	window.setInterval(function(){beep();},1000);
	tajmer(60*50);
	btn.innerHTML="/*----*/";
	btn.removeEventListener('click',function(){clearInterval();});
	onStart();
//	setInterval(beep,1000);
}
var onStart=function(){
	btn=document.getElementById("dugme");
	btn.innerHTML="Klikni za start";
	btn.addEventListener('click',code);
}
addEventListener('load',onStart);