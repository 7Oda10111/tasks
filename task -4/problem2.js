function isPrefix(word, prefix) {
  if(word.startsWith(prefix.slice(0,-1)) ){
    return console.log(true);
  }else{
    return console.log(false);
  }	
}

function isSuffix(word, suffix) {
  if(word.endsWith(suffix.slice(1))){
    return console.log(true);
  } else{
    return console.log(false);
  }
}
isPrefix("automation", "auto-") // true

isSuffix("arachnophobia", "-phobia") // true

isPrefix("retrospect", "sub-") // false

isSuffix("vocation", "-logy") // false