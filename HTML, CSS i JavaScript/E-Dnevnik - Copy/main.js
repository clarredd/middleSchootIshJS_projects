this.onload=initate;
var username=localStorage.getItem("user");//podaci o prethodno ulogogavom korisniku
function initate(){//metoda pri učitavanju
    try{
        let a=localStorage.getItem("test");//provera pristupa
        load();
    }catch(e){
        document.body.textContent="Oprostite, ali nema pristupa memoriji. ";
    }
}
function load(){//metoda pokretanja
    if(username){
        view();
    }else{
        showLoginDialog();
    }
}