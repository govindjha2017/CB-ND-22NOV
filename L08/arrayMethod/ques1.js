let arr = [
    {firstName:'raj',lastName:'Gupta',age:25},
    {firstName:'teena',lastName:'singh',age:29},
    {firstName:'meena',lastName:'gautam',age:31},
    {firstName:'deepika',lastName:'padukone',age:25},
]

// {25:2,29:1,31:1}


let ans = arr.reduce((acc,item)=>{
    if(acc[item.age]){
        acc[item.age]+=1
    }else{
        acc[item.age]=1
    }

    return acc;
},{});

console.log(ans);