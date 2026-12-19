function findNemo(sentence) {
if (sentence.split(" ").includes("Nemo")) {
    return console.log(`I found Nemo at ${sentence.split(" ").indexOf("Nemo")+1}!`);    
}else{
    return console.log("I can't find Nemo :(");
}
}
findNemo("I am finding Nemo !") // "I found Nemo at 4!"

findNemo("Nemo is me") // "I found Nemo at 1!"

findNemo("I Nemo am") // "I found Nemo at 2!"
