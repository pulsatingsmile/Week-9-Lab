function challenge2(array) {
    let reversedarr = [];
    for (let i = array.length - 1; i >= 0; i--) {
        reversedarr.push(array[i]);
    }
    return reversedarr;
}

console.log(challenge2([14, 15, 16, 20]));
console.log(challenge2([5, 4, 3, 2, 1]));
console.log(challenge2([]));