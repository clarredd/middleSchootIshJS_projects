var accountStorage={
    username:null,
    logIn:function(name){
        this.username=name;
    },
    getItem:function(attr){
        return localStorage.getItem(this.username+"-"+attr);
    },
    setItem:function(attr,val){
        localStorage.setItem(this.username+"-"+attr,val);
    },
    logOut:function(){
        this.username=null;
    }
};