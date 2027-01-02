let arr = [34,11,56,71,37];

console.log("arr:",arr);

let filterArr = arr.filter((item,ind,arr)=>{
    // console.log(item,ind,arr)

     if(item%2==0){
        return true;
     }
})

console.log(filterArr);