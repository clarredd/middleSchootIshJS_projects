class imageDataCanvas{
	constructor(width,height){
		this.width=width;
		this.height=height;
		this.fillStyle=[0,0,0,255]; //black
		
		this.image_data=new ImageData(width,height);
	}
	fillRect(x_start,y_start,width,height){
		for(let i=0;i<width;i++){
			for(let j=0;j<height;j++){
				let x=x_start+i;
				let y=y_start+j;
				
				let block_index=4*(y*this.width+x);
				
				this.image_data.data[block_index+0]=this.fillStyle[0];
				this.image_data.data[block_index+1]=this.fillStyle[1];
				this.image_data.data[block_index+2]=this.fillStyle[2]
				this.image_data.data[block_index+3]=this.fillStyle[3];
			}
		}
	}
	colorPxl(x,y){
		let block_index=4*(y*this.width+x);
		
		this.image_data.data[block_index+0]=this.fillStyle[0];
		this.image_data.data[block_index+1]=this.fillStyle[1];
		this.image_data.data[block_index+2]=this.fillStyle[2]
		this.image_data.data[block_index+3]=this.fillStyle[3];
	}
	putOnCanvas(ctx){
		ctx.putImageData(this.image_data,0,0);
	}
}

class viewer{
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
	/*
	static arr_multiply(arr,n){//like in python arr*n  ;  [x,y]*3=[x,y,x,y,x,y]
		let arr_copy=arr.slice();//like arr.copy() in python
		for(let i=1;i<n;i++){
			arr_copy=arr_copy.concat(arr);
		}
		return arr_copy;
	}
	*/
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
		
		
		this.image_data_canvas=new imageDataCanvas(this.canvas_width,this.canvas_height);
		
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
		this.image_data_canvas.fillStyle=this.background_color;
		this.image_data_canvas.fillRect(0,0,this.canvas_width,this.canvas_height);
	}
	fillPxl(x,y){
		//this.image_data_canvas.fillRect(this.canvas_width/2+x,this.canvas_height/2-y,1,1);
		this.image_data_canvas.colorPxl(this.canvas_width/2+x,this.canvas_height/2-y);
	}
	show(){
		this.image_data_canvas.fillStyle=this.foreground_color;
		for(let x=this.canvas_width/-2;x<=this.canvas_width/2;x++){
			for(let y=this.canvas_height/-2;y<=this.canvas_height/2;y++){
				//if(Math.random()<((this.f(x,y)-this.val_offset)/this.val_scale)){
				if(Math.random()<((this.f(x,y)+this.val_offset)/(this.val_scale+this.val_offset))){
				//if(Math.random()<.05){
					this.fillPxl(x,y);
				}
			}
		}
	}
	tick(){
		this.clear_canvas();
		this.show();
		this.image_data_canvas.putOnCanvas(this.ctx);
	}
	color_start(){
		//this.clear_canvas();
		for(let x=this.canvas_width/-2;x<=this.canvas_width/2;x++){
			for(let y=this.canvas_height/-2;y<=this.canvas_height/2;y++){
				let val=(this.f(x,y)+this.val_offset)/(this.val_scale+this.val_offset);
				//val=x/600+.5;
				//let val=f(x,y);
				//alert(val);
				let clr=Math.max(Math.round(val*255),0);//.toString(16);
				this.image_data_canvas.fillStyle=[clr,clr,clr,255];
				this.fillPxl(x,y);
			}
		}
		//this.graph_sine();
		this.image_data_canvas.putOnCanvas(this.ctx);
	}
	graph_sine(){
		this.image_data_canvas.fillStyle=this.foreground_color;
		for(let x=this.canvas_width/-2;x<=this.canvas_width/2;x++){
			this.fillPxl(x,Math.sin(x/50)*250);
		}
	}
}

//var f = (x,y) => Math.sin((x+y)/10);
//var f = (x,y) => (Math.sin((x+y)/10)+1)/2;//Math.atan(y/x);
var f = (x,y) => Math.sin(Math.sqrt((x/20)**2+(y/20)**2))+1;//without +1;
//var f = (x,y) => y/200;//+600/200;

var x;
addEventListener("load",function(){
	x=new viewer(document.getElementById("kanvas"),500,500,0,[0,0,0,255],[255,255,255,255],f,!true);
	//new viewer(document.getElementById("kanvas"),1350,600,0,"black","white",f,!true);
});