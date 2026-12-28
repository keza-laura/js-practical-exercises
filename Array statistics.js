function arrayStats(arr) {
    let sum = 0;
    let average = 0;
    for (let num of arr){
        sum = sum + num;
        average = sum/ arr.length;
    }
    return {"sum": sum, "average": average.toFixed(2), "max": Math.max(...arr), "min": Math.min(...arr)  }
}

console.log(arrayStats([1,2,3,4,5]))
