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