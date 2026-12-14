let arr = [ 1 , 2 , 3 , 4 , 5 ]
let newArr =[];
let length = arr.length;

for (let i = 0; i < length; i++){
    newArr.push(arr.splice(0 ,1))
    arr.reverse();   
}
newArr = newArr.flat()
console.log(newArr);

