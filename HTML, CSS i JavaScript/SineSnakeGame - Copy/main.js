class SizeData{
	constructor(width,height){
		if(!(typeof width==="number"&&typeof height==="number")){
			throw "Parameters' data type cannot be used due their data type. ";
		}
		this.width=width;
		this.height=height;
	}
}
class JoyStickInterface{
	constructor(obj,on_release){
		if(!(typeof on_release==="function")){
			throw "on_release parameter must be function";
		}
		obj.addEventListener("mousedown",function(e){
			this.mousedown_event=e;
		}.bind(this));
		obj.addEventListener("mouseup",function(e){
			var x1=this.mousedown_event.clientX;
			var y1=this.mousedown_event.clientY;
			var x2=e.clientX;
			var y2=e.clientY;
			var width=x2-x1;
			var height=y1-y2;
			on_release(width,height);
		}.bind(this));
		this.canvas=canvas;
	}
}
class Rectangle{
	constructor(x,y,width,height,color,speed/*in pixels per frame*/){
		this.x=x;
		this.y=y;
		this.width=width;
		this.height=height;
		this.color=color;
		this.speed=speed;
		this.type="rectangle";
	}
	actions_in_frame(ctx){
		this.draw(ctx);
		this.x+=this.speed;
	}
	draw(ctx){
		ctx.fillStyle=this.color;
		ctx.fillRect(this.x,this.y,this.width,this.height);
	}
}
class Line{
	constructor(x1,y1,x2,y2,color,speed/*in pixels per frame*/){
		this.x1=x1;
		this.y1=y1;
		this.x2=x2;
		this.y2=y2;
		this.color=color;
		this.speed=speed;
		this.type="line";
	}
	actions_in_frame(ctx){
		this.draw(ctx);
		this.x1+=this.speed;
		this.x2+=this.speed;
	}
	draw(ctx){
		ctx.strokeStyle=this.color;
		ctx.beginPath();
		ctx.moveTo(this.x1,this.y1);
		ctx.lineTo(this.x2,this.y2);
		ctx.stroke();
	}
}
class Circle{
	constructor(x,y,r,color,speed/*in pixels per frame*/){
		this.x=x;
		this.y=y;
		this.r=r;
		this.color=color;
		this.speed=speed;
		this.type="circle";
	}
	actions_in_frame(ctx){
		this.draw(ctx);
		this.x+=this.speed;
	}
	draw(ctx){
		ctx.fillStyle=this.color;
		ctx.beginPath();
		ctx.arc(this.x,this.y,this.r,0,Math.PI*2,true/*or false*/);
		ctx.fill();
	}
}
class GraphicsHandler{
	constructor(canvas){
		this.canvas=canvas;
		this.objects=[];
	}
	add(obj){
		this.objects.push(obj);
	}
	remove_hidden_objects(){
		var iter_index=0;
		for(let object of this.objects){
			let remove_object=false;
			switch(object.type){
				case "line":
					remove_object|=Math.max(object.x1,object.x2)<0;
					remove_object|=Math.min(object.x1,object.x2)>this.canvas.width;
					break;
				case "rectangle":
					remove_object|=(object.x+object.width)<0;
					remove_object|=object.x>this.canvas.width;
					break;
				case "circle":
					remove_object|=(object.x+object.r)<0;
					remove_object|=(object.x-object.r)>this.canvas.width;
					break;
				default:
					throw "Type '"+object.type+"' isn't supported. "
			}
			if(remove_object){
				this.objects.splice(iter_index,1);
			}
			iter_index++;
		}
	}
	actions_in_frame(){
		for(let object of this.objects){
			object.actions_in_frame(this.canvas.getContext("2d"));
		}
		this.remove_hidden_objects();
	}
}
class interval{
	constructor(a,b){
		this.pocetak=a;
		this.kraj=b;
	}
	get duzina(){
		return this.kraj-this.pocetak;
	}
	static seku_li_se(a,b){//not used in project;may be wrong
		return a.duzina>Math.abs(b.pocetak-a.pocetak)||b.duzina>Math.abs(a.pocetak-b.pocetak);
	}
	sadrzi(x){
		return x>this.pocetak&&x<this.kraj;
	}
}
const cutting={
	is_cutting_rectangle_rectangle:function(a,b){//not used;possibly wrong
		return a.width<Math.abs(a.x-b.x)&&a.height<Math.abs(a.y-b.y);
	},
	is_cutting_circle_rectangle:function(a,b){
		return new interval(b.x-a.r,b.x+b.width+a.r).sadrzi(a.x)&&new interval(b.y-a.r,b.y+b.height+a.r).sadrzi(a.y);
	},
	is_cutting_circle_circle:function(a,b){
		return Math.sqrt(Math.pow(a.x-b.x,2)/*kvadrat je uvek poozitivan broj neprecizno receno u ovom slucaju*/
		+Math.pow(a.y-b.y,2)/*kvadrat je uvek poozitivan broj neprecizno receno u ovom slucaju*/
		)<(a.r+b.r);
	}
};
class game{
	constructor(canvas,scoreLbl,canvas_size,background_color,head_color,spike_color,food_color,frame_period,
		default_sine_data,positive_default_user_input,min_height_joystick,min_angle_in_radians,
		head_x,half_head,default_y,spike_possibility,food_possibility,spike_height){
		this.canvas_size=canvas_size;
		this.canvas=canvas;
		canvas.width=canvas_size.width;
		canvas.height=canvas_size.height;
		this.ctx=canvas.getContext("2d");
		this.background_color=background_color;
		this.sine_data=default_sine_data;
		this.head_x=head_x;
		this.center_head_y=default_y;
		this.head_y=default_y;
		this.half_head=half_head;
		this.head_color=head_color;
		this.spike_color=spike_color;
		this.food_color=food_color;
		this.sine_x=0;//used for the sine drawing
		this.scoreLbl=scoreLbl;
		this.score=0;
		this.prevous_coord=null;
		this.spike_possibility=spike_possibility;
		this.food_possibility=food_possibility;
		this.spike_height=spike_height;
		this.graphics_handler=new GraphicsHandler(canvas);
		this.positive_or_negative_user_input=positive_default_user_input?1:-1;
		new JoyStickInterface(document.body,function(w,h){
			var h_less_than_0=h<0;
			/*
			w=game.absolute_value(w);
			h=game.absolute_value(h);
			*/
			w=Math.abs(w);
			h=Math.abs(h);
			var move_too_small=h<min_height_joystick||Math.atan(h/w)<min_angle_in_radians;
			if(!move_too_small){
				this.sine_data={
					width:w,
					height:h
				};
				this.sine_x=0;
				this.center_head_y=this.head_y;
				this.positive_or_negative_user_input=h_less_than_0?1:-1;
			}
		}.bind(this));
		this.mainloop=window.setInterval(this.action_per_frame.bind(this),frame_period);
	}
	/*
	static absolute_value(x){
		return (x<0?-1:1)*x;
	}
	*/
	static randint(a,b){
		return a+Math.round((b-a)*Math.random());
	}
	random_coords(){
		return {x:game.randint(0,(this.canvas.width)-1),y:game.randint(0,(this.this.canvas.height)-1)};
	}
	clear_canvas(){
		this.ctx.fillStyle=this.background_color;
		this.ctx.fillRect(0,0,this.canvas_size.width,this.canvas_size.height);
	}
	show_score(){
		this.scoreLbl.textContent=this.score.toString()/*+" "+this.old_coords.length*/;
	}
	static invert(arr){
		var output=[];
		for(let index=arr.length-1;index>=0;index--){
			output.push(arr[index]);
		}
		return output;
	}
	static draw_circle(ctx,x,y,r){
		ctx.beginPath();
		ctx.arc(x,y,r,0,Math.PI*2,true/*or false*/);
		ctx.fill();
	}
	show_head(){
		this.ctx.fillStyle=this.head_color;
		game.draw_circle(this.ctx,this.head_x,this.head_y,this.half_head);
	}
	show(){
		this.show_head();
		this.show_sine_center_line();
		this.show_score();
	}
	move(){
		this.head_y=Math.sin(this.sine_x)*this.positive_or_negative_user_input*this.sine_data.height
		+this.center_head_y;
		this.sine_x+=(Math.PI/2)/this.sine_data.width;
		if(this.prevous_coord===null){
			this.prevous_coord=this.head_y;
		}else{
			this.graphics_handler.add(new Line(this.head_x-1,this.prevous_coord,this.head_x,
				this.head_y,this.head_color,-1));
			this.prevous_coord=this.head_y;
		}
	}
	check_for_die(){
		var died=false;
		died|=this.head_y-this.half_head<0;
		died|=this.head_y>this.canvas.height-this.half_head;
		died|=this.is_touching_a_spike();
		if(died){
			//this.clear_canvas();
			//this.show();
			//this.graphics_handler.action_per_frame();
			clearInterval(this.mainloop);
		}
	}
	show_sine_center_line(){
		this.ctx.strokeStyle=this.ctx.head_color;
		this.ctx.beginPath();
		this.ctx.moveTo(0,this.center_head_y);
		this.ctx.lineTo(this.canvas.width,this.center_head_y);
		this.ctx.stroke();
	}
	spawn_spike(){
		this.graphics_handler.add(new Rectangle(this.canvas.width,game.randint(0,this.canvas.height),
			this.half_head,this.spike_height,this.spike_color,-1));
	}
	spawn_food(){
		this.graphics_handler.add(new Circle(this.canvas.width+this.half_head,game.randint(0,
			this.canvas.height+this.half_head),this.half_head,this.food_color,-1));
	}
	is_touching_a_spike(){
		for(let object of this.graphics_handler.objects){
			if(object.type==="rectangle"){//if it is a spike
				if(cutting.is_cutting_circle_rectangle(new Circle(this.head_x,this.head_y,this.half_head
					/*other parameters not need; constructor will recive null*/),object)){
						return true;
				}
			}
		}
		return false;
	}
	check_for_food_eaten(){
		var iter_index=0;
		for(let object of this.graphics_handler.objects){
			if(object.type==="circle"){//if it is an apple
				if(cutting.is_cutting_circle_circle(new Circle(this.head_x,this.head_y,this.half_head
					/*other parameters not need; constructor will recive null*/),object)){
						this.graphics_handler.objects.splice(iter_index,1);//delete eaten apple
						this.score++;
				}
			}
			iter_index++;
		}
	}
	action_per_frame(){
		this.clear_canvas();
		this.show();
		this.move();
		if(Math.random()<=this.spike_possibility){
			this.spawn_spike();
		}
		if(Math.random()<=this.food_possibility){
			this.spawn_food();
		}
		this.graphics_handler.actions_in_frame();
		this.check_for_food_eaten();
		this.check_for_die();
	}
}
addEventListener("load",function(){
	new game(document.getElementById("canvas"),document.getElementById("score"),new SizeData(500,500),"black",
		"green","yellow","red",50,new SizeData(50,150),true,45,Math.PI/180*45/*45 degrees*/,180,10,
		250,0.03-0.03,0.03,100);
});