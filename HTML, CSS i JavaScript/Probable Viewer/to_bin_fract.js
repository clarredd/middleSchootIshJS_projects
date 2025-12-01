/*
def to_bin_fract(x,l):
	output=[]
	for i in range(1,l+1):
		output.append(x>=.5)
		x=2*(x-.5)
		if x<0: x+=1
	return output

data=to_bin_fract(1/7,8*2)

print("0.",end="")

for d in data:
	print(int(d),end="")

print()
print("  ",end="")
for i in range(len(data)):
	print((i+1)%10,end="")
*/
function to_bin_fract(x,l){
	let output=[];//var
	for(let i=1;i<=l;i++){
		output.push(x>=.5);
		x=2*(x-.5);
		if(x<0) x+=1;
	}
	return output;
}

var bool_to_int=x=>{if(x)return 1; else return 0;};

var data=to_bin_fract(1/7,8*2);

var str_to_alert="0.";
for(let d of data){
	str_to_alert+=bool_to_int(d);
}
str_to_alert+="\n+";
for(let i=0;i<data.length;i++){
	str_to_alert+=(i+1)%10;
}

alert(str_to_alert);