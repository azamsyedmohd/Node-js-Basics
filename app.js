const z = require('./xyz');
const { sum,multiply } = require('./calculate');

var name = "Namaste NodeJS";

var a = 10;
var b = 20;

console.log(name);
console.log(a + b);

sum(a, b);
multiply(a,b);