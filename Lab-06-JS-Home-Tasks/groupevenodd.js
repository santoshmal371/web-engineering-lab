function groupEvenOdd(arr) {
  return {
    even: arr.filter(n => n % 2 === 0),
    odd: arr.filter(n => n % 2 !== 0)
  };
}


console.log(groupEvenOdd([1, 2, 3, 4, 5, 6]));