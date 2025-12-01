class _enum{
	constructor(){
		this.elems=Array.prototype.slice.call(arguments);
	}
}
class enumVariable{
	constructor(_enum,value){
		if(!(_enum.elems.includes(value))){
			throw "Value '"+value+"' is not in enum. ";
		}
		this.val=value;
		this._enum=_enum;
	}
	get value(){
		return this.val;
	}
	set value(value){
		if(!(this._enum.elems.includes(value))){
			throw "Value '"+value+"' is not in enum. ";
		}
		this.val=value;
	}
}
class SpecialKeyboardHandler{
	constructor(prop,gore,dole,levo,desno,pauza){
		this.prop=prop;
		this.gore=gore;
		this.dole=dole;
		this.levo=levo;
		this.desno=desno;
		this.pauza=pauza;
	}
}
class game{
	static directions=new _enum("up","down","left","right");
	constructor(canvas,scoreLbl,canvaswidth,canvasheight,field_width,field_height,start_x,start_y,direction,
	background_color,field_color,food_color,boja_mreze,
	period,keyboard_settings,moze_kroz_zidove,moze_kroz_sebe,prikazi_mrezu){
		if(canvaswidth%field_width!==0||canvasheight%field_height!==0){
			throw "Dimenzije kanvasa ne odgovaraju dimenzijama polja. ";
		}
		/*
		if(!(game.arrays_equal(this.direction._enum.elems,game.directions.elems))){
			throw "Pravac mora biti izveden od enum-a 'game.directions'. ";
		}
		*/
		if(direction._enum!=game.directions){
			throw "Pravac mora biti izveden od enum-a 'game.directions'. ";
		}
		this.background_color=background_color;
		this.field_color=field_color;
		this.food_color=food_color;
		this.boja_mreze=boja_mreze;
		this.scoreLbl=scoreLbl;
		this.canvas=canvas;
		this.canvaswidth=canvaswidth;
		this.canvasheight=canvasheight;
		this.field_width=field_width;
		this.field_height=field_height;
		this.start_x=start_x;
		this.start_y=start_y;
		this.direction=direction;
		this.coordinates=[];
		this.keyboard_settings=keyboard_settings;
		this.paused=false;
		this.is_game_over=false;
		this.moze_kroz_zidove=moze_kroz_zidove;
		this.moze_kroz_sebe=moze_kroz_sebe;
		this.period=period;
		this.prikazi_mrezu=prikazi_mrezu;
		this.initate();
	}
	/*
	static arrays_equal(a,b){
		return JSON.stringify(a)===JSON.stringify(b);
	}
	*/
	static randint(a,b){
		return a+Math.round((b-a)*Math.random());
	}
	random_coords(){
		return {x:game.randint(0,(this.column_number)-1),y:game.randint(0,(this.row_number)-1)};
	}
	get length(){
		return this.coordinates.length;
	}
	show_score(){
		this.scoreLbl.textContent=this.length.toString();
	}
	initate(){
		this.column_number=this.canvaswidth/this.field_width;
		this.row_number=this.canvasheight/this.field_height;
		this.canvas.width=this.canvaswidth;
		this.canvas.height=this.canvasheight;
		this.ctx=this.canvas.getContext("2d");
		this.coordinates.push({x:this.start_x,y:this.start_y});
		this.start_x=undefined;
		this.start_y=undefined;
		this.food_coords=this.random_coords();
		window.addEventListener("keydown",function(e){
			if(!(this.is_game_over)){
			switch(e[this.keyboard_settings.prop]){
				case this.keyboard_settings.gore: //ArrowUp
					if(!(this.paused)){
					if(this.direction.value==="down"&&!(this.moze_kroz_sebe)){//sigurnosno srpecavanje da zmija udari u samu sebe ako ne moze kroz sebe
						if(this.length===1){
							this.direction.value="up";
						}
					}else{
						this.direction.value="up";
					}
					}
					break;
				case this.keyboard_settings.dole: //ArrowDown
					if(!(this.paused)){
					if(this.direction.value==="up"&&!(this.moze_kroz_sebe)){//takodje
						if(this.length===1){
							this.direction.value="down";
						}
					}else{
						this.direction.value="down";
					}
					}
					break;
				case this.keyboard_settings.levo: //ArrowLeft
					if(!(this.paused)){
					if(this.direction.value==="right"&&!(this.moze_kroz_sebe)){//takodje
						if(this.length===1){
							this.direction.value="left";
						}
					}else{
						this.direction.value="left";
					}
					}
					break;
				case this.keyboard_settings.desno: //ArrowRight
					if(!(this.paused)){
					if(this.direction.value==="left"&&!(this.moze_kroz_sebe)){//takodje
						if(this.length===1){
							this.direction.value="right";
						}
					}else{
						this.direction.value="right";
					}
					}
					break;
				case this.keyboard_settings.pauza: //pause
					this.paused=!(this.paused);
					if(this.paused){
						clearInterval(this.mainloop);
					}else{
						this.mainloop=window.setInterval(this.tick.bind(this),this.period);
					}
					break;
			}
			}
		}.bind(this));
		this.mainloop=window.setInterval(this.tick.bind(this),this.period);
	}
	clear_canvas(){
		this.ctx.fillStyle=this.background_color;
		this.ctx.fillRect(0,0,this.canvaswidth,this.canvasheight);
	}
	nacrtaj_mrezu(){
		this.ctx.strokeStyle=this.boja_mreze;
		for(let x=this.field_width;x<this.canvaswidth;x+=this.field_width){
			this.ctx.beginPath();
			this.ctx.moveTo(x,0);
			this.ctx.lineTo(x,this.canvasheight);
			this.ctx.stroke();
			this.ctx.closePath();
		}
		for(let y=this.field_height;y<this.canvasheight;y+=this.field_height){
			this.ctx.beginPath();
			this.ctx.moveTo(0,y);
			this.ctx.lineTo(this.canvaswidth,y);
			this.ctx.stroke();
			this.ctx.closePath();
		}
	}
	game_over(){
		clearInterval(this.mainloop);
		this.is_game_over=true;
	}
	show_snake(){
		this.ctx.fillStyle=this.field_color;
		for(let coord of this.coordinates){
			this.ctx.fillRect(this.field_width*coord.x,this.field_height*coord.y,this.field_width,this.field_height);
		}
	}
	check_for_die(){
		var coords=game.last_elem_of(this.coordinates);
		var die=false;
		die|=coords.x<0;
		die|=coords.x>=this.column_number;
		die|=coords.y<0;
		die|=coords.y>=this.row_number;
		if(!(this.moze_kroz_sebe)){
			die|=game.count_of_coords_in_arr(coords,this.coordinates)>1;
		}
		if(die){
			this.game_over();
		}
	}
	static count_of_coords_in_arr(elem,arr){
		var count=0;
		for(let iter of arr){
			if(iter.x===elem.x&&iter.y===elem.y){
				count++;
			}
		}
		return count;
	}
	static last_elem_of(arr){
		return arr[arr.length-1];
	}
	move(){
		var new_coord=this.nova_coord_pri_pomeranju();
		this.coordinates.shift();
		this.coordinates.push(new_coord);
	}
	nova_coord_pri_pomeranju(){
		var coords=game.last_elem_of(this.coordinates);
		switch(this.direction.value){
			case "up":
				var new_coord={x:coords.x,y:coords.y-1};
				break;
			case "down":
				var new_coord={x:coords.x,y:coords.y+1};
				break;
			case "left":
				var new_coord={x:coords.x-1,y:coords.y};
				break;
			case "right":
				var new_coord={x:coords.x+1,y:coords.y};
				break;
		};
		if(this.moze_kroz_zidove){
			new_coord={x:(new_coord.x+(this.column_number)/*potrebno je dodati za slucaj koda je koordinata -1*/)%(this.column_number),
			y:(new_coord.y+(this.row_number)/*pogledaj prethodni komentar*/)%(this.row_number)};
		}
		return new_coord;
	}
	check_for_food_eaten(){
		var coords=game.last_elem_of(this.coordinates);
		if(coords.x===this.food_coords.x&&coords.y===this.food_coords.y/*coords===this.food_coords*/){
			this.food_eaten();
		}
	}
	koordinata_iza_zmije(){
		var coords=game.last_elem_of(this.coordinates);
		switch(this.direction.value){
			case "up":
				var new_coord={x:coords.x,y:coords.y+1};
				break;
			case "down":
				var new_coord={x:coords.x,y:coords.y-1};
				break;
			case "left":
				var new_coord={x:coords.x+1,y:coords.y};
				break;
			case "right":
				var new_coord={x:coords.x-1,y:coords.y};
				break;
		};
		return new_coord;
	}
	food_eaten(){
		this.coordinates=[this.koordinata_iza_zmije()].concat(this.coordinates);
		this.food_coords=this.random_coords();
	}
	show_food(){
		this.ctx.fillStyle=this.food_color;
		this.ctx.fillRect(this.food_coords.x*this.field_width,this.food_coords.y*this.field_height,this.field_width,this.field_height);
	}
	show(){
		this.show_snake();
		this.show_food();
	}
	tick(){
		this.clear_canvas();
		if(this.prikazi_mrezu){//save() doesn't work
			this.nacrtaj_mrezu();
		}
		this.show();
		this.move();
		this.check_for_die();
		this.check_for_food_eaten();
		this.show_score();
	}
}
addEventListener("load",function(){
	new game(document.getElementById("kanvas"),document.getElementById("score"),500,500,10,10,0,0,new enumVariable(game.directions,"right"),
	"black","green","red","white",100.5,new SpecialKeyboardHandler("code","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"),false,false,false);
});