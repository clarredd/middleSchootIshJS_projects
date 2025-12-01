class block{
    constructor(polja,click_boja,standard_boja,onclick){
        this.polja=polja;
        this.click_boja=click_boja;
        this.standard_boja=standard_boja;
        this.onclick=onclick;
        this.clicked=false;
        this.initate();
    }
    on_click_action(){
        if(this.clicked){
            this.clicked=false;
            this.set_colours(this.standard_boja);
        }else{
            this.clicked=true;
            this.set_colours(this.click_boja);
        }
        this.onclick();
    }
    initate(){
        for(let sub of this.polja){
            let elem=document.getElementById(sub)
            //elem.textContent="----";
			elem.style.width="50px";
			elem.style.height="50px";
            elem.onclick=this.on_click_action.bind(this);
            elem.style.cursor="pointer";
            this.set_colours(this.standard_boja);
        }
    }
    set_colours(boja){
        for(let sub of this.polja){
            let elem=document.getElementById(sub)
            elem.style.backgroundColor=boja;
            elem.style.color=boja;
        }
    }
}
this.onload=function(){
    //alert();
    this.onerror=()=>{alert("ERROR");};
    var gore_levo=new block(["0:0","1:0","0:1"],"red","rgb(0,100,100)",function(){});
    //gore_levo.initate();
    var gore_desno=new block(["2:0","3:0","3:1"],"green","lightgreen",function(){});
    //gore_desno.initate();
    var sredina=new block(["1:1","2:2","2:1","1:2"],"blue","lightblue",function(){});
    //sredina.initate();
    var dole_levo=new block(["0:3","1:3","0:2"],"yellow","orange",function(){});
    //dole_levo.initate();
    var dole_desno=new block(["3:3","2:3","3:2"],"purple","pink",function(){});
    //dole_desno.initate();
};