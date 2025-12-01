class viewer1{
	constructor(canvas,canvas_width,canvas_height,period,background_color,foreground_color,f,max_mode){
		this.canvas=canvas;
		this.canvas_width=canvas_width;
		this.canvas_height=canvas_height;
		this.period=period;
		this.background_color=background_color;
		this.foreground_color=foreground_color;
		this.f=f;
		this.max_mode=max_mode;
		this.initate();
	}
	initate(){
		this.canvas.width=this.canvas_width;
		this.canvas.height=this.canvas_height;
		this.ctx=this.canvas.getContext("2d");
		
		if(this.max_mode){
			this.val_scale=undefined;
			this.val_offset=undefined;
			for(let x=this.canvas_width/-2;x<=this.canvas_width/2;x++){
				for(let y=this.canvas_height/-2;y<=this.canvas_height/2;y++){
					let val=this.f(x,y);
					if(this.val_scale===undefined&&this.val_offset===undefined){
						this.val_scale=val;
						this.val_offset=val;
					}else{
						if(val>this.val_scale){
							this.val_scale=val;
						}
						if(val<this.val_offset){
							this.val_offset=val;
						}
					}
				}
			}
			//this.val_offset*=-1;
		}else{
			this.val_scale=1;
			this.val_offset=0;
		}
		
		//this.mainloop=window.setInterval(this.tick.bind(this),10);//this.period);
		/*
		for(;;){
			this.tick();
			//window.setTimeout(function(){},1);
		}
		*/
		
		this.color_start();
	}
	clear_canvas(){
		this.ctx.fillStyle=this.background_color;
		this.ctx.fillRect(0,0,this.canvas_width,this.canvas_height);
	}
	fillPxl(x,y){
		this.ctx.fillRect(this.canvas_width/2+x,this.canvas_height/2-y,1,1);
	}
	show(){
		this.ctx.fillStyle=this.foreground_color;
		for(let x=this.canvas_width/-2;x<=this.canvas_width/2;x++){
			for(let y=this.canvas_height/-2;y<=this.canvas_height/2;y++){
				//if(Math.random()<((this.f(x,y)-this.val_offset)/this.val_scale)){
				//if(Math.random()<((this.f(x,y)+this.val_offset)/(this.val_scale+this.val_offset))){
				if(Math.random()<.05){
					this.fillPxl(x,y);
				}
			}
		}
	}
	tick(){
		this.clear_canvas();
		this.show();
	}
	color_start(){
		//this.clear_canvas();
		
		var log=[];
		
		for(let x=this.canvas_width/-2;x<=this.canvas_width/2;x++){
			for(let y=this.canvas_height/-2;y<=this.canvas_height/2;y++){
				let val=(this.f(x,y)+this.val_offset)/(this.val_scale+this.val_offset);
				//let val=f(x,y);
				//alert(val);
				let clr_str=Math.max(Math.round(val*255),0).toString(16);
				this.ctx.fillStyle="#"+clr_str+clr_str+clr_str;
				
				//console.log("hii");//this.ctx.fillStyle.length);
				if(this.ctx.fillStyle.length!==7&&!(log.contains(this.ctx.fillStyle))){
					alert(this.ctx.fillStyle);
					//log.push(this.ctx.fillStyle);
				}
				
				this.fillPxl(x,y);
			}
		}
		//this.graph_sine();
	}
	graph_sine(){
		this.ctx.fillStyle=this.foreground_color;
		for(let x=this.canvas_width/-2;x<=this.canvas_width/2;x++){
			this.fillPxl(x,Math.sin(x/50)*250);
		}
	}
}

//var f = (x,y) => Math.sin((x+y)/10);
//var f = (x,y) => (Math.sin((x+y)/10)+1)/2;//Math.atan(y/x);
var f = (x,y) => Math.sin(Math.sqrt((x/20)**2+(y/20)**2))+1;
//var f = (x,y) => y/200;//+600/200;

addEventListener("load",function(){
	new viewer1(document.getElementById("kanvas1"),500,500,0,"black","white",f,!true);
	//new viewer(document.getElementById("kanvas"),1350,600,0,"black","white",f,!true);
});

//I now realised that the reason for terrible speed is actually printing pixels. 
//Idea for fixing: use P(x) to change only some pixlels. 