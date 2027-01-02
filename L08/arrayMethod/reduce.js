let arr = [34,11,56,71,37];
console.log("arr",arr)

let x = arr.reduce((acc,item,ind,arr)=>{
    // console.log(item,ind,arr);
    console.log(acc);
    return ind*5;
})

// console.log(x);

let sum = arr.reduce((acc,item)=>{
    return acc+item;
})

console.log("array sum",sum);