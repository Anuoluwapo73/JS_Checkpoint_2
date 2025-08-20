let num = 33;
primeCheck = function (n) {
    if (n<=1) return false;
    for(let i = 2; i<n;i++) {
        if(n%i===0) {
            console.log(`${num} is not a prime number`);
        }
    }
    console.log(`${num} is a prime number`);
}
    
primeCheck()