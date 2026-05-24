// loop- same kam ko multiple time kar-wna ho to loop use krt hai


// while loop
let i = 1;                // intl pnt(src)
while (i <= 100) {    // condition 
  console.log(i);       // working
  i++;
}


// do while loop
let n = 100;
do {
  console.log(n)
  n--;
}
while (n >= 1)


// for loop
for (let j = 1; j <= 100; j++) {
  console.log(j)
}


// jump statement 
// break
for (k = 1; k <= 100; k++) {
  if (k == 30) {
    break;
  }
  console.log(k)
}


// continue
for (a = 1; a <= 100; a++) {
  if (a == 50) {
    console.log("continue")
    continue;
  }
  console.log(a)
}


// multiplication table
let t = parseInt(prompt("Enter your number:"))

for (m = 1; m <= 10; m++) {
  // console.log(t*m)
  console.log(`${t} * ${m} = ${t * m}`)
}


// sum of n natural number
let u = parseInt(prompt('Enter your number:'))
let sum = 0
for (s = 1; s <= u; s++) {
  sum += s
}
console.log(sum)


// factorial
let f = parseInt(prompt('Enter your number:'))
let fact = 1
for (i = 1; i <= f; i++) {
  fact *= i
}
console.log(`your factorial of ${f} is ${fact}`)


// prime number
let p = parseInt(prompt('Enter your number:'))
let c = 0
if (n<=1) {
  console.log("not prime")
}
for (let i=2; i <= n; i++) {
  if (n%i==0) {
    c++;
  }
  if (c == 1) {
    console.log("prime")
  }
  else {
    console.log("not prime")
  }
}


