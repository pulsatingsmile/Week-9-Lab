function challenge5(string) {
    let count = 0;
    for (let i = 0; i < string.length; i++) {
        if(string[i] === " ") {
            count++;
        }
    }
    count++;
    return count;
}

console.log(challenge5("Hello World"));
console.log(challenge5("This is the best day"));
console.log(challenge5("a bb ccc dddd e"));
