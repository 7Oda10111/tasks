let fristNum = 9;
let secondNum = 4;
let greatNum;
let smallNum;
let result = 0;


    if (fristNum > secondNum) {
        greatNum = fristNum
        smallNum = secondNum
    }else{
        greatNum = secondNum
        smallNum = fristNum
    }


for (let i = smallNum+1; i < greatNum; i++) {
    if (i%2 !=0) {
        result+=i;
    }
}


console.log(result);
