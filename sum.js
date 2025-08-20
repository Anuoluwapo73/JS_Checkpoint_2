
let arr = [39, 23, 12, 99, 65, 87];
let count = 0;
sumNum = function () {
    for (let i = 0; i < arr.length; i++) {
        count += arr[i];
    }
    console.log(`The sum is ${count}`)
}
sumNum()
