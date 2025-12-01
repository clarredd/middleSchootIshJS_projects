class User{
    constructor(username,password){
        this.UserName=username;
        this.PassWord=password;
        this.Data={};
        if(super.AccessAllowed){
            this.SaveData();
        }
    }
    SetItem(attr,val){
        this.Data[attr]=val;
    }
    _SetItem(){
        alert(this.window);
        var attr=this.window.prompt("Enter key. ");
        if(attr){
            var value=this.window.prompt("Enter value. ");
            if(value){
                this.SetItem(attr,value);
                //this.window.close();
                this.Show();
                if(super.AccessAllowed){
                    this.SaveData();
                }
            }
        }
    }
    SaveData(){
        localStorage.setItem(this.UserName,JSON.stringify(this.Data));
    }
    static _LogIn(){
        var name=prompt("Enter username. ");
        if(name){
            let pass=prompt("Enter password. ");
            if(pass){
                for(var index=0;index<this.Users.length;index++){
                    if(this.Users[index].UserName===name){
                        break;
                        alert();
                    }
                }
                alert(index);
                if(this.Users[index].PassWord===pass){
                    this.Users[index].Show();
                }else{
                    alert("Invalid password or username. ");
                }
            }
        }
    }
    static _AddUser(){
        var name=prompt("Enter username. ");
        if(name){
            let pass=prompt("Enter password. ");
            if(pass){
                for(var index=0;index<this.Users.length;index++){
                    if(this.Users[index].UserName===name){
                        break;
                        alert();
                    }
                }
                if(index===this.Users.length){
                    this.Users.push(new User(name,pass));
                    alert(JSON.stringify(this.Users));
                }else{
                    alert("Account alerty exits. ");
                }
            }
        }
    }
    static DeleteUser(username){
        for(var index=0;index<this.Users.length;index++){
            if(this.Users[index].username==username){
                break;
            }
        }
        this.Users=this.Users.splice(index,1);
    }
    static _DeleteUser(){
        var name=prompt("Enter username. ");
        if(name){
            let pass=prompt("Enter password. ");
            if(pass){
                for(var index=0;index<this.Users.length;index++){
                    if(this.Users[index].UserName===name){
                        break;
                        //alert();
                    }
                }
                //alert(index);
                if(this.Users[index].PassWord===pass){
                    this.DeleteUser(name);
                }else{
                    alert("Invalid password or username. ");
                }
            }
        }
    }
    static LoadData(){
        for(let index=0;index<localStorage.length;index++){
            this.Users.push(localStorage.getItem(localStorage.key(index)));
        }
    }
    static initate(){
        this.Users=[];
        try{
            localStorage.getItem("none");
            this.AccessAllowed=true;
            this.LoadData();
        }catch(e){
            alert("Acces to localStorage denied. ");
            this.AccessAllowed=false;
        }
    }
    GetItem(attr){
        return this.data[attr];
    }
    DeleteAttr(attr){
        delete this.Data[attr];
    }
    _DeletePair(attr){
        if(this.window.confirm("Are you sure? ")){
            this.DeleteAttr(attr);
            this.Show();
        }
    }
    Show(){
        if(!(this.window)){
            this.window=open("about:blank");
        }
        alert(this.window);
        this.window.document.title="User '"+this.UserName+"'";
        var body=this.window.document.body;
        var setButton=document.createElement("button");
        body.appendChild(setButton);
        setButton.textContent="Set pair of data";
        setButton.onclick=this._SetItem;
        var tableOuter=document.createElement("table");
        body.appendChild(tableOuter);
        var table=document.createElement("tbody");
        tableOuter.appendChild(table);
        table.innerHTML="<tr><th>Key</th><th>Value</th><th>Delete pair</th></tr>";
        for(let attr in this.Data){
            let row=document.createElement("tr");
            table.appendChild(row);
            let field1=document.createElement("td");
            row.appendChild(field1);
            let field2=field1;
            row.appendChild(field2);
            let field3=field2;
            row.appendChild(field3);

            let key=document.createElement("label");
            let val=key;
            key.textContent=attr;
            field1.appendChild(key);
            val.textContent=this.GetItem(attr);
            field2.appendChild(val);
            let deletePair=document.createElement("button");
            deletePair.textContent="Delete pair";
            deletePair.onclick=()=>{this._DeletePair(attr);};
            field3.appendChild(deletePair);
        }
    }
}
this.onload=()=>{
    User.initate();
    this.onerror=()=>{alert("ERROR");};
};