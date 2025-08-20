let arr = [90, 84, 77, 111, 35, 43];
let biggest = arr[0];
let smallest = arr[0];
max = function () {
    for (i of arr) {
        if (i > biggest) {
            biggest = i;
        }
    }
    console.log(`The maximum is ${biggest}`)

    for (i of arr) {
        if (i < smallest) {
            smallest = i;
        }
    }
    console.log(`The minimum is ${smallest}`)
}
max()
