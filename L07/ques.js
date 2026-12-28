var x = 30;
console.log(x);
var a=76;
function outer(){
    x++;
    function inner(){
        console.log(a);
        var a=30;
        console.log(a);
        x++;
        a++;
        console.log(x);
        console.log(a);
    }
    console.log("hello")
    inner();
    console.log(a);
    let a=10;
}
outer();
console.log(a);