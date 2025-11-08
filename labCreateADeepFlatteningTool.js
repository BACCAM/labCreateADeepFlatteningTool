function steamrollArray(arr) {
    let flat = [];
  
    for(let i = 0; i < arr.length; i++){
      if(Array.isArray(arr[i])){
        flat = flat.concat(steamrollArray(arr[i]));
      }else {
       flat.push(arr[i]);
      }
    }
    console.log("flat: " + flat);
    return flat;
  }
  steamrollArray([[["a"]], [["b"]]]);