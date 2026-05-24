// synchronous  function -> sync fnc

// console.log("hello");
// console.log("bye");
// console.log("ok");
// console.log("hello");
// console.log("okay");
// console.log("bye");


// Asynchronous function -> async fnc

// console.log(1);
// console.log(2);
// console.log(3);
// setTimeout(() => {
//   console.log("Hello");
// }, 2000);
// console.log(4);
// console.log(5);


// callback function
// Method 1.

// function calc(a, b, NewCallBack) {
//   NewCallBack(a, b)
// }
// calc(15, 2, (a, b) => {
//   console.log(a + b);
// })


// Method 2.

function sum(a, b) {
  console.log(a + b)
}
function calc(a, b, NewCallBack) {
  NewCallBack(a, b)
}
calc(10, 2, sum)