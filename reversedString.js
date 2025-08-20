let string = 'Hello';
space = "";
reversed = function () {
    for (i = string.length - 1; i >= 0; i--) {
        space += string[i];
    }
    console.log(space)
}
reversed()