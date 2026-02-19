let input = parseInt(prompt("Enter factorial number:"));
console.log(input);

//using for loop

const usingLoop = (inp) => {
  let factorialResult = 1;
  for (let i = 1; i <= inp; i++) {
    factorialResult = factorialResult * i;
  }
  return factorialResult;
};

console.log(usingLoop(input));

//reduce function
const usingReduce = (inp) => {
  let arrayFac = [];
  for (let i = inp; i >= 1; i--) {
    arrayFac.push(i);
  }
  console.log(arrayFac);
  let factorialResult2 = arrayFac.reduce((a, b) => a * b);
  return factorialResult2;
};
console.log(usingReduce(input));

// making array using Array.from & slice
let num = input;
let arraylst = Array.from(Array(num + 1).keys());
let newArray = arraylst.slice(1).reduce((a, b) => a * b);

console.log(newArray);
