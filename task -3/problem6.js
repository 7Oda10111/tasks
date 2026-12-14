let arr =[ 20 , 1 , 9 , 4 ]
let resultArr =[]
let min =arr[0] 
for (let i = 0; i < arr.length; i++) {
    for (let x = 0; x < arr.length; x++) {
        if ( x <= i) {
            continue 
        }else{
            resultArr.push(arr[i] + arr[x] + x - i)
        }
    }   
}
for (let i of resultArr) {
    if (i < min) {
        min = i
    }
}
console.log(min ,resultArr);


