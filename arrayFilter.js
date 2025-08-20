
const arr = [9, 15, 6, 10, 75, 2]
filterArr = function () {
    for (i of arr) {
        if (i % 3 == 0 && i % 5 == 0) {
            console.log(`${i} is divisible by 3 and 5`)
        }
        else if (i % 3 == 0) {
            console.log(`${i} is divisible by only 3`)
        }
        else if (i % 5 == 0) {
            console.log(`${i} is divisible by only 5`)
        }
        else {
            console.log(i)
        }
    }
}
filterArr()