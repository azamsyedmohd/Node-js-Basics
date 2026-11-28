console.log('Sum Module Executed!');

function calculateSum(a, b) {
    const summ = a + b;
    console.log(summ);
    return summ;
}

const value = calculateSum(2, 4);
console.log(value);

module.exports = calculateSum;