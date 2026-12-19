function bomb(str) {
  if(str.toLocaleLowerCase().includes("bomb")){
    return console.log("duck!!!"); 
  }else{
    return console.log("There is no bomb, relax.");  
  }
}
bomb("There is a bomb.") // "Duck!!!"

bomb("Hey, did you think there is a bomb?") // "Duck!!!"

bomb("This goes boom!!!") // "There is no bomb, relax."