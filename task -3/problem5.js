let arr = [ 4 , 1 , 3 , 10 , 8 ]
let max = 0;
let min =arr[0] ;
for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
        max = arr[i]
    }
        
    if (arr[i] < min ) {
        min = arr[i]
    }
}
arr[arr.indexOf(max)] =min
arr[arr.indexOf(min)]= max
console.log(max ,min ,arr );
