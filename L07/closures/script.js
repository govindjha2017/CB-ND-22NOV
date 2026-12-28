
let money = 50;

function outer(){
    money++;
    let a=10;
    function inner(){
        console.log(money);
        console.log(a);
    }
    return inner;
}

let fun = outer();
fun()