// for the marks 

let marks = parseInt(prompt("Enter your Marks:"))

if (marks >= 33) {
  console.log("pass")

  if (marks >= 90) {
    console.log("Very Good")
  }
  else {
    console.log("Better luck next time")
  }
}
else {
  console.log("Fail")
}