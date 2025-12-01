const width=400,height=200;
const canvasID="kanvas";
const sliderID="slider";
var ctx;
const valLblID="lbl";

const event_type="mousemove";//"change";

addEventListener("load",function(){
	var canvas=document.getElementById(canvasID);
	canvas.width=width;
	canvas.height=height;
	ctx=canvas.getContext("2d");
	
	document.getElementById(sliderID).addEventListener(event_type,onSlide);//no idea about the best event_type
});
function onSlide(){
	var val=document.getElementById(sliderID).value;
	
	document.getElementById(valLblID).textContent=val.toString();
	
	var image_data=new ImageData(width,height);
	for(let i=0;i<4*width*height;i+=4){
		image_data.data[i+0]=val;
		image_data.data[i+1]=val;
		image_data.data[i+2]=val;
		image_data.data[i+3]=255;
	}
	
	ctx.putImageData(image_data,0,0);
	
	var col=val.toString(16);
	ctx.fillStyle="#"+col+col+col;
	ctx.fillRect(0,0,width/2,height/2);
}

//For a future release: Add orientation const ( "horisontal","vertical"). 