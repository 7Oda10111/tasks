function capMe(arr) {
for (let i = 0; i < arr.length; i++) {
        arr[i]= arr[i].slice(0 ,1).toUpperCase() + arr[i].slice(1).toLowerCase();
}
return console.log(arr);
}
capMe(["mavis", "senaida", "letty"]) // ["Mavis", "Senaida", "Letty"]

capMe(["samuel", "MABELLE", "letitia", "meridith"]) // ["Samuel", "Mabelle", "Letitia", "Meridith"]

capMe(["Slyvia", "Kristal", "Sharilyn", "Calista"]) // ["Slyvia", "Kristal", "Sharilyn", "Calista"]