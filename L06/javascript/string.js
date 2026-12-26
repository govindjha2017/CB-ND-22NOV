let str = "This is 'string' and we are learning JS";
let x = 'Hello "world"'
let y = `"kuchh" 'bhi'`
console.log(str);
// console.log(x);
// console.log(y);

// let money = 50;
// let msg = `i have ${money} rs`;
// console.log(msg);

// console.log(str.toLowerCase())
// console.log(str.toUpperCase())
// console.log(str.slice(3,9))

// console.log(str.replace('is',"qwer"))
// console.log(str.replaceAll('is',"qwer"))

// let temp = str.split(" ");
let temp = str.split("is");
console.log(temp);

let fileName = 'abc.png';

let renameFile = fileName.split('.')[0]+".jpeg"
console.log(renameFile)