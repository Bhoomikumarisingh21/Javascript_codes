const data=[30,34,43,52,50,65,70,54,67,80]
let max=0;
for(let i=0;i<data.length;i++){
    if(data[i]>max){
        max=data[i]
    }
}
console.log(max)