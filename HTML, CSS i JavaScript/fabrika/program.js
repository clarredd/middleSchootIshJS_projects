var sef;
this.onload=()=>{
    sef=new Worker("sef.js");
    sef.addEventListener('message',function(poruka){
        printf("prijem: "+poruka.data);
    });
    sef.addEventListener('error',(e)=>{printf('greška kod šefa: '+JSON.stringify(e));});
};
function pokreni_komandu(){
    var komanda=document.getElementById("komandaUlaz").value;
    posalji(komanda);
}
function posalji(zahtev){
    sef.postMessage(zahtev);
    printf("slanje: "+zahtev);
}
function printf(string){
    document.getElementById("status").textContent+=string+"\n";
}