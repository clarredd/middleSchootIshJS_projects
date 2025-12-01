var data=[];
this.onload=initate;
function initate(){

}
function povuciPOdatke(){
    data=JSON.parse(localStorage.getItem("podaci"));
}
function memorisi(){
    localStorage.setItem("podaci",JSON.stringify(data));
}
function dodajKorisnika(){
    var imena=[];
    for(let elem of data){
        imena.push(elem.username);
    }
    var ime=prompt("Unesite ime novog korisnika. ");
    if(imena.includes(ime)){
        alert("Korisničko ime '"+ime+"' već posoji. ");
        dodajKorisnika();
    }else{
        if(ime){
        let lozinka=prompt("Unesite lozinku. ");
        if(lozinka){
            data.push(new User(ime,lozinka));
        }
        }
    }
}
function obrisiKorisnika(){

}