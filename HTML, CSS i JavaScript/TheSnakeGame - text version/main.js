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
	static names=[];
	static directions=new _enum("up","down","left","right");
	constructor(name,table,scoreLbl,field_character,row_number,column_number,start_x,start_y,direction,period,keyboard_settings,moze_kroz_zidove,moze_kroz_sebe){
		if(game.names.includes(name)){
			throw "Game with name '"+name+"' already exits. ";
		}
		/*
		if(!(game.arrays_equal(this.direction._enum.elems,game.directions.elems))){
			throw "Pravac mora biti izveden od enum-a 'game.directions'. ";
		}
		*/
		if(direction._enum!=game.directions){
			throw "Pravac mora biti izveden od enum-a 'game.directions'. ";
		}
		this.name=name;
		game.names.push(this.name);
		this.field_character=field_character;
		this.row_number=row_number;
		this.column_number=column_number;
		this.scoreLbl=scoreLbl;
		this.table=table;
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
	game_over(){
		clearInterval(this.mainloop);
		this.is_game_over=true;
	}
	show_snake(){
		for(let coord of this.coordinates){
			document.getElementById(this.name+"_"+coord.x+"_"+coord.y).classList=["snake"+"_"+this.name];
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
		document.getElementById(this.name+"_"+this.food_coords.x+"_"+this.food_coords.y).classList=["food"+"_"+this.name];
	}
	show(){
		this.show_snake();
		this.show_food();
	}
	clear(){
		this.table.innerHTML="";
		for(let y=0;y<(this.row_number);y++){
			let row=document.createElement("tr");
			this.table.appendChild(row);
			for(let x=0;x<(this.column_number);x++){
				let field=document.createElement("td");
				field.textContent=this.field_character;
				//&nbsp; is space character in html code
				field.id=this.name+"_"+x+"_"+y;
				field.classList=["none"+"_"+this.name];
				row.appendChild(field);
			}
		}
	}
	tick(){
		this.clear();
		this.show();
		this.move();
		this.check_for_die();
		this.check_for_food_eaten();
		this.show_score();
	}
	/*
	use .none_[name] , .food_[name] and .snake_[name] in CSS to style
	all fields are td-s and game a table
	tip:to show grid set border of table
	constructor(name,<tbody>,scoreLbl,field_character,row_number,column_number,start_x,start_y,direction,period,keyboard_settings,moze_kroz_zidove,moze_kroz_sebe)
	*/
}
addEventListener("load",function(){
	new game("main",document.getElementById("table"),document.getElementById("score"),"+",15,15,0,0,new enumVariable(game.directions,"right"),
	200,new SpecialKeyboardHandler("code","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"),true,true);
});