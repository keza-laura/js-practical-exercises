function oddSquares(arr){
    let squares = arr.filter((num) => num % 2 !== 0).map((num) => num * num);
    return squares;
}

console.log(oddSquares([1,2,3,4,5]));

