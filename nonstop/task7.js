let arr=[10,21,23,11,56,20]
for(let x of arr){
    if(x %2==0){
        
        console.log("even:"+x)
    }else{
        console.log("Odd:"+x)
    }
}
console.log(arr.length)
arr.push(45)
console.log(arr)
arr.pop(45)
console.log(arr)



