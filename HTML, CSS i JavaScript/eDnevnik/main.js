this.onload=()=>{loginPage();this.addEventListener('error',()=>{alert("ERROR");});};
function loginPage(){
    function logOn(){
        alert();
    }
    function newAcc(){
        alert(" 1");
        //localStorage.setItem(username1.text+"-pass",pass1.text)
    }
    function reset(){
        if(confirm("Da li ste sigurni?")){
        for(let x=0;x<localStorage.length;x++){
            sessionStorage.clear();//localStorage.removeItem(localStorage.key(x));
        }
        }
        alert("Operacija uspešno izvršena. ");
    }
    document.body.innerHTML="";
    var login=document.createElement("fieldset");
    var create=document.createElement("fieldset");
    document.body.appendChild(login);
    document.body.appendChild(create);
    var a=document.createElement("legend");
    a.textContent="Login";
    login.appendChild(a);
    var b=document.createElement("legend");
    b.textContent="Novi nalog";
    create.appendChild(b);

    var username=document.createElement("input");
    login.appendChild(username);
    login.appendChild(document.createElement('br'));
    username.type="text";
    username.placeholder="Unesite korisničko ime. "
    var pass=document.createElement("input");
    login.appendChild(pass);
    login.appendChild(document.createElement('br'));
    pass.type="text";
    pass.placeholder="Unesite lozinku. ";
    var logBtn=document.createElement("button");
    logBtn.textContent="Uloguj se";
    logBtn.onclick=logOn;
    login.appendChild(logBtn);
    login.appendChild(document.createElement('br'));

    var username1=document.createElement("input");
    create.appendChild(username1);
    create.appendChild(document.createElement('br'));
    username1.type="text";
    username1.placeholder="Unesite korisničko ime. "
    var pass1=document.createElement("input");
    create.appendChild(pass1);
    create.appendChild(document.createElement('br'));
    pass1.type="text";
    pass1.placeholder="Unesite lozinku. ";
    var newBtn=document.createElement("button");
    newBtn.textContent="Uloguj se";
    newBtn.onclick=newAcc;
    create.appendChild(newBtn);
    create.appendChild(document.createElement('br'));

    var RESET=document.createElement("button");
    RESET.textContent="Obriši kompletno skladište";
    RESET.addEventListener('click',reset);
    document.body.appendChild(RESET);
}