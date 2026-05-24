// age-> 18-allowed,13-teenager,not allowed
 let age=parseInt(prompt("Enter your Age:"))

if(age>=18){
  console.log("Allowed")
}
else if(age>=13){
  console.log("Teenager")  
}
else{
  console.log("not Allowed")
}   

// Even or Odd
    // 1st method
let n=7
if(n%2==0){
  console.log("Even")
}
else{
  console.log("odd")
}


  //  2nd method
  // Ternary-- ternary ek syntax hai jo single line condition provide kar-ne me help kart-a hai
  // ternary-syntax-- Variable= condition? "statement1" : "statement2";

  // let num=10
  let result= num%2==0? "Even" : "Odd";
  console.log(result)

  
