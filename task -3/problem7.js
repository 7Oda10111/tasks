let arr = [ 5 , 6 , 2  , 3 , 2 ]
let min = arr[0];

for (let i = 0; i < arr.length; i++) {
    if (arr[i] < min) {
        min = arr[i];
    }
}
console.log(min ,arr.indexOf(min)+1);
