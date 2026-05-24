// switch statement
// traffic color 

let color = prompt("Enter your traffic color")

switch (color) {
  case 'red':
    console.log("STOP")
    break;

  case 'green':
    console.log("GO")
    break;

  case 'yellow':
    console.log("HOLD")
    break;

  default:
    console.log("Invalid choice")

}

let n = parseInt(prompt("Enter your number"))

switch (n) {

  case 1:
    console.log("Monday")
    break;

  case 2:
    console.log("Tuesday")
    break;

  case 3:
    console.log("Wednesday")
    break;

  case 4:
    console.log("Thursday")
    break;

  case 5:
    console.log("Friday")
    break;

  case 6:
    console.log("Saturday")
    break;

  case 7:
    console.log("Sunday")
    break;

 default:
  console.log("Invalid choice")
}


let name= "Rites"
console.log(name.length)