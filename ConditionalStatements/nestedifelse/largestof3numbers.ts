let a: number = 10;
let b: number = 25;
let c: number = 15;

if (a >= b && a >= c) {
    console.log("A is the largest: " + a);
}
else if (b >= a && b >= c) {
    console.log("B is the largest: " + b);
}
else {
    console.log("C is the largest: " + c);
}