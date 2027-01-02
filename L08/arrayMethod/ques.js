let arr = [
    {firstName:'raj',lastName:'Gupta',age:25},
    {firstName:'teena',lastName:'singh',age:29},
    {firstName:'meena',lastName:'gautam',age:31},
    {firstName:'deepika',lastName:'padukone',age:25},
]


// op:-  ["raj Gupta","deepika padukone"]


// let filterArr = arr.filter((item)=>{
//     if(item.age==25){
//         return true;
//     }
// });
// console.log(filterArr);
// let mapArr = filterArr.map((item)=>{

//     return item.firstName+" " + item.lastName
// });
// console.log(mapArr);


let op = arr.filter((item)=>{
    if(item.age==25){
        return true;
    }
}).map((item)=>{
    return item.firstName+" " + item.lastName
})

console.log(op);