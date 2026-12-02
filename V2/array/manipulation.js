const numbers = [10, 20, 30, 40, 50];

class ArrayManipulator {
    constructor(arr){
        this.arr = arr;
    };
    
    traverse(){
        for(let i=0; i<this.arr.length; i++){
            console.log(this.arr[i])
        }
    }

    find(target){
        for (let i = 0; i < this.arr.length; i++) {
           if(this.arr[i]===target){
            console.log(true)
            return true;
        }
    };
    console.log(false)

    }

    push(item){
        this.arr[this.arr.length]=item;
        console.log(this.arr.length);
        console.log(this.arr);
        console.log(this.arr.length);
    }

    pop(){
      this.arr.length=this.arr.length-1;
      console.log(this.arr)  
    }

    unshift(item){
        for (let i = this.arr.length; i >=0; i--) {
        let temp = this.arr[i-1];
        this.arr[i]=temp;
        if(i===0){
         this.arr[0]=item;
        }
        }
        console.log(this.arr)
    }

    shift(){
        for (let i = 0; i < this.arr.length; i++) {
        //    let temp = arr[i];
            this.arr[i]= this.arr[i+1]
        }
        this.arr.length=this.arr.length-1
        console.log(this.arr)
    }

    update(index,value){
        this.arr[index]=value
    }

    addValueAtSpecificIndex(index,value){

    }


}

const obj = new ArrayManipulator(numbers);
// obj.traverse();
// obj.find(200);
obj.push(30)
// obj.pop()
// obj.unshift(5)
// obj.shift()
