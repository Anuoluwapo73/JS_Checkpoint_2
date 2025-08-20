
let count = 1;
multiplyNum = function (n) {
    for (let i = 1; i <= n; i++) {
        count *= i;
    }
    console.log(`The answer is ${count}`)
}
multiplyNum(5);
