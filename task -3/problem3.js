let arr = [ 1 , 1 , 3 , 3 , 5 , 5 , 7 ,7 ]
let counter = 0;
for (let i = 0; i < arr.length; i++) {
    for (let x = 0; x < arr.length; x++) {        
        if (arr[i] == arr[x] + 1) {
            counter++
        }else continue;
    }
}
console.log(counter);
