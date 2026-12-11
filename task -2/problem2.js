let x = 12;
let y = 8;
let greatest;
let smallest;
if (x > y) {
    greatest = x;
    smallest = y;
}else {
    greatest = y;
    smallest = x;
}
for (let i = greatest; i >= 1; i--) {
    if (greatest % i == 0 && smallest % i == 0) { 
        console.log(i);
        break;
    }    
}