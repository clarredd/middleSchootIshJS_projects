const text_tag_name="font";
const show_graph_like_coords=!true;

addEventListener("load",function(){
	document.body.appendChild(document.createElement("br"));
	document.body.appendChild(document.createElement("br"));
	for(let canvas of document.getElementsByTagName("canvas")){
		canvas.addEventListener("mousemove",function(e){
			var x=e.offsetX;
			var y=e.offsetY;
			
			if(show_graph_like_coords){
				x=x-canvas.width/2;
				y=canvas.height/2-y;
			}
			
			document.getElementById(this.id+"_x").textContent=x.toString();
			document.getElementById(this.id+"_y").textContent=y.toString();
			
			var color=this.getContext("2d").getImageData(x,y,1,1).data;
			
			document.getElementById(this.id+"_color").textContent="rgba("+color.toString()+")";
			
			/*
			if(color[0]!==color[1]||color[1]!==color[2]){//is it a grey, like the project requires
				alert("bad job");
			}
			*/
		});
		
		canvas.addEventListener("mouseout",function(){
			document.getElementById(this.id+"_x").textContent="??";
			document.getElementById(this.id+"_y").textContent="??";
			
			document.getElementById(this.id+"_color").textContent="??";
		});
		
		
		let id_label=document.createElement(text_tag_name);
		id_label.textContent=" | "+"ID: '"+canvas.id+"': "+" X: ";
		document.body.appendChild(id_label);
		
		let x_val_label=document.createElement(text_tag_name);
		x_val_label.textContent="??";
		x_val_label.id=canvas.id+"_x";
		document.body.appendChild(x_val_label);
		
		let y_label=document.createElement(text_tag_name);
		y_label.textContent=" ; Y: ";
		document.body.appendChild(y_label);

		let y_val_label=document.createElement(text_tag_name);
		y_val_label.textContent="??";
		y_val_label.id=canvas.id+"_y";
		document.body.appendChild(y_val_label);
		
		let color_label=document.createElement(text_tag_name);
		color_label.textContent=" ; Color: ";
		document.body.appendChild(color_label);
		
		let color_val_label=document.createElement(text_tag_name);
		color_val_label.textContent="??";
		color_val_label.id=canvas.id+"_color";
		document.body.appendChild(color_val_label);
		
		let end_label=document.createElement(text_tag_name);
		end_label.textContent=" |";
		document.body.appendChild(end_label);
		
		document.body.appendChild(document.createElement("br"));
	}
});