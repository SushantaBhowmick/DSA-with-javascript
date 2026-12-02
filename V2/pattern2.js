

console.log("Pattern2")


class Pattern2{
    constructor() {}

    square(n){
        for(let i=0; i<n; i++){
            let raw =""
            for(let j=0; j<n; j++){
                raw += "* "
            }
            console.log(raw )
        }
    }
    triangle(n){
        for(let i =0; i<n;i++){
            let row="";
            for(let j=0; j<=i; j++){
                row +="* "
            }
            console.log(row)
        }
    }
    triangleNumber(n){
        for (let i = 1; i <=n; i++) {
            let row="";
           for (let j = 1; j <=i; j++) {
            row+=`${j} `
           }
           console.log(row)
        }
    }
    triangleSameNumber(n){
        for (let i = 1; i <=n; i++) {
            let row="";
           for (let j = 1; j <=i; j++) {
            row+=`${i} `
           }
           console.log(row)
        }
    }

    reverseTriangle(n){
        for (let i = 0; i <n; i++) {
            let row=""
            for(let j=n-i;j>0;j--){
                row+="* "
            }
            console.log(row)
        }
    }
    reverseTriangleNumber(n){
        for (let i = n; i >=1; i--) {
            let row=""
            for(let j=1;j<=i;j++){
                row+=j
            }
            console.log(row)
        }
    }

    pyramid(n){
        for (let i = 1; i <= n; i++) {
            let row=""
            for (let j = n-i; j >0; j--) {
               row+="  "
            }
            
            for (let k = 1; k <=i*2-1; k++) {
               row+="* "
            }
            console.log(row)
        }
    }

    reversePyramid(n){

          for (let i = n; i >=1; i--) {
            let row=""
            for (let j = n-i; j >0; j--) {
               row+="  "
            }
            
            for (let k = 1; k <=i*2-1; k++) {
               row+="* "
            }
            console.log(row)
        }
    }

    rombos(n){
         for (let i = 1; i <= n; i++) {
            let row=""
            for (let j = n-i; j >0; j--) {
               row+=" "
            }
            
            for (let k = 1; k <=i*2-1; k++) {
               row+="*"
            }
            console.log(row)
            
        }
        for (let i = n; i >=1; i--) {
            let row=""
            for (let j = n-i; j >0; j--) {
               row+=" "
            }
            
            for (let k = 1; k <=i*2-1; k++) {
               row+="*"
            }
            console.log(row)
        }
    }
}

const obj = new Pattern2();

// obj.square(5)
// obj.triangle(5)
obj.triangleNumber(5)
// obj.triangleSameNumber(5)
// obj.reverseTriangle(5)
// obj.reverseTriangleNumber(5)
// obj.pyramid(5)
// obj.reversePyramid(5)
// obj.rombos(5)