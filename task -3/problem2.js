let arr =[ 1, 2, 0, 4, 0, 5, 6 ]
let newArr =[]

for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
        newArr.push(arr[i])
    }else{
        newArr.reverse();
        newArr.push(arr[i])
    }
}
console.log(newArr);
