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
class game{
	constructor(canvas,scoreLbl,canvas_size,background_color,head_color,frame_period,
		default_sine_data,positive_default_user_input,min_height_joystick,min_angle_in_radians,
		head_x,half_head,default_y,score_increment_per_frame){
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
		this.sine_x=0;//used for the sine drawing
		this.scoreLbl=scoreLbl;
		this.score=0;
		this.old_coords=[];
		this.score_increment_per_frame=score_increment_per_frame;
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
	show_old_coords(){
		this.ctx.beginPath();
		this.ctx.strokeStyle=this.head_color;
		var iter=1;
		for(let old_coord of game.invert(this.old_coords)){
			//let index=iter-1;
			let prop/*property*/=iter===1?"moveTo":"lineTo";
			this.ctx[prop](this.head_x-iter,old_coord);
			iter++;
		}
		this.ctx.stroke();
	}
	remove_not_neccesary_old_coords(){
		if(this.old_coords.length>this.head_x){
			let new_old_coords=game.invert(this.old_coords.concat([])/*need to make new_old_coords other instance;
			to when edit new_old_coords donnot edit this.old_coords*/);
			new_old_coords.length=this.head_x;//removes all not neccesary coords
			this.old_coords=game.invert(new_old_coords);
		}
	}
	show(){
		this.show_head();
		this.show_old_coords();
		this.show_sine_center_line();
		this.show_score();
	}
	move(){
		this.head_y=Math.sin(this.sine_x)*this.positive_or_negative_user_input*this.sine_data.height
		+this.center_head_y;
		this.sine_x+=(Math.PI/2)/this.sine_data.width;
		this.old_coords.push(this.head_y);
	}
	check_for_die(){
		var died=false;
		died|=this.head_y<0;
		died|=this.head_y>this.canvas.height;
		if(died){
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
	action_per_frame(){
		this.clear_canvas();
		this.show();
		this.move();
		this.remove_not_neccesary_old_coords();
		this.check_for_die();
		this.score+=this.score_increment_per_frame;
	}
}
addEventListener("load",function(){
	new game(document.getElementById("canvas"),document.getElementById("score"),new SizeData(500,500),"black",
	"green",50,new SizeData(50,150),true,45,Math.PI/180*45/*45 degrees*/,180,10,250,1);
});