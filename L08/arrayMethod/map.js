
let arr = [33,11,56,71,37,63];


let mapArr = arr.map((item,ind,arr)=>{
    // console.log(item,ind,arr)

    // return "Hello"

    return ind*5;
})

console.log(mapArr);

console.log("arr",arr)