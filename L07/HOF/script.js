
// function fun(){
//     let x = 40;

//     let add =()=>{
//         console.log("inside add function")
//     }

//     return add;
// }

// let p = fun();
// console.log(p);




function fun(p){
    console.log(p);

    p()
}

let a = 11;
let b = ()=>{
    console.log("inside b function")
}

fun(b)