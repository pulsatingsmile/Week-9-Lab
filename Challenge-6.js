function challenge6(array) {
  countA = 0;
  countb = 0;
  countc = 0;

  if (array.length === 0) {
    return "array is empty";
  }

  for (let i = 0; i < array.length; i++) {
    if (array[i] === "a") {
      countA++;
    } else if (array[i] === "b") {
      countb++;
    } else if (array[i] === "c") {
      countc++;
    }
  }
  return compareCounts(countA, countb, countc);
}

function compareCounts(counta, countb, countc) {
  if (counta > countb && countA > countc) {
    return "a is the winner";
  } else if (countb > counta && countb > countc) {
    return "b is the winner";
  } else if (countc > counta && countc > countb) {
    return "c is the winner";
  } else if (counta === countb && counta > countc) {
    return "a and b are both winners";
  } else if (counta === countc && counta > countb) {
    return "a and c are both winners";
  } else if (countb === countc && countb > counta) {
    return "b and c are both winners";
  }
}

console.log(challenge6(["a", "b", "a", "c", "a"]));
console.log(challenge6(["a", "b", "b", "c", "a"]));
console.log(challenge6([]));