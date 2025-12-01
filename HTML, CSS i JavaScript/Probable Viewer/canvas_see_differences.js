const id1="kanvas1";
const id2="kanvas";
const width=500;
const height=500;

addEventListener('load',function(){
	document.body.appendChild(document.createElement("br"));
	document.body.appendChild(document.createElement("br"));
	
	var canvas1=document.getElementById(id1);
	var canvas2=document.getElementById(id2);
	
	var data1=canvas1.getContext("2d").getImageData(0,0,width,height);
	var data2=canvas2.getContext("2d").getImageData(0,0,width,height);
	
	
	var output=document.createElement("canvas");
	output.width=width;
	output.height=height;
	output.style.border="solid black 1px";
	document.body.appendChild(output);
	var ctx=output.getContext("2d");
	
	var out_data=new ImageData(width,height);
	
	for(let i=0;i<=4*width*height;i+=4){
		if(data1.data[i+0]===data2.data[i+0]){
			out_data.data[i+0]=255;
		}
		if(data1.data[i+1]===data2.data[i+1]){
			out_data.data[i+1]=255;
		}
		if(data1.data[i+2]===data2.data[i+2]){
			out_data.data[i+2]=255;
		}
		
		out_data.data[i+3]=255;
	}
	
	ctx.putImageData(out_data,0,0);
});