const z = require('./xyz');
const { sum,multiply } = require('./calculate');

// Yes! Absolutely. In Node.js, you can directly import a JSON file using require().
// You don't need to use module.exports inside the JSON file.
const data=require('./data.json')

var name = "Namaste NodeJS";

var a = 10;
var b = 20;

console.log(name);
console.log(a + b);

sum(a, b);
multiply(a,b);