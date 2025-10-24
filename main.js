function squareDigits(num){
  //given nums 
  //square each and concat them
  //9119 => 811181
  //Math.pow() for each number
  
  let nums = +num.toString().split('').map(x => x * x).join('')
  
  
  return nums;
}

console.log(9119)//81181
console.log(765)//81181
console.log(3212)