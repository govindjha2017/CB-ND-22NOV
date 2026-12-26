
// let arr = [34,67,11,15,23,"Hello"];
// console.log(arr.length);
// console.log(arr[2]);
// console.log("before",arr);

// // arr.push(13)
// // arr.pop()
// // arr.pop()

// // arr.unshift("start")
// // arr.shift()

// // arr.splice(2,1)
// // arr.splice(2,2)
// // arr.splice(2,0,5,6,35,67)

// // arr.splice(2,2,45,13)

// console.log("after",arr);



let arr1 = [23,56,73,24,18];
console.log(arr1);
console.log(arr1.slice(2,4))

let arr2 = [11,12,45];
// console.log(arr2);

// let x = arr2.concat(arr1);
// // console.log(x);

let y = [...arr1,...arr2];
console.log(y);

let [a,b,...c] = arr1;
console.log(a);
console.log(b);
console.log(c);

// for(let i=0;i<arr1.length;i++){
//     console.log(arr1[i])
// }

// for(let item of arr1){
//     console.log(item);
// }

// for(let x in arr1){
//     console.log(x);
// }