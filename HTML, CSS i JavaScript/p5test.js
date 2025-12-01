const combinations=[
  [1,0,0],
  [0,1,0],
  [0,0,1],
  
  [1,1,0],
  [1,0,1],
  [0,1,1],
  
  [1,1,1]
];

var index=0;
var c=0;
var ch=1;
var change_counter=0;

function comb_to_data(index,num){
  var output=[0,0,0];
  
  for(let i=0;i<3;i++){
    if(combinations[index][i])
      output[i]=num;
  }
  
  return output;
}

function setup() {
  createCanvas(400, 400);
}

function mousePressed(){
  index++;
  c=0;
  ch=1;
  if(index>=7)
     index=0;
}

function draw() {
  background(comb_to_data(index,c));
  c+=ch;
  if((c==256&&ch==1)||(c==0&&ch==-1)){
    ch*=-1;
    change_counter++;
  }
  if(change_counter>=2){
    change_counter=0;
    index++;
    c=0;
    if(index>=7)
       index=0;
  }
}