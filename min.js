const arr=[20,40,10,50,60,47,90,60,70,90]
let min=arr[0];
for (let i=0;i<arr.length;i++){
    if(arr[i]<min){
        min=arr[i]
    }
}
console.log(min)