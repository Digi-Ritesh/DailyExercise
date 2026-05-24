// callback << promise << await
// callback function se better hot-a hai promise function

// Promise function--(promise ek function hot-a hai jo promise krt hai ya to kam  pending me rhg ya fulfilled ho jyg ya fir rejected ho jyg)
// promise ke 3 state hte hai.  i-> unfulfilled/pending  ii-> fulfilled/resolve  iii-> reject

// promise 2 method se hte hai. 
// i-> .then()  (promise ko fulfill ya resolve(res) krn ke liy)  
//  ii-> .catch()  (promise jo reject(rej) hua hai us ko catch krn ke liy)

// promise = new Promise((resolve, reject) => {
//   console.log('I am a Promise');

//   resolve("success")
// })

// promise = new Promise((resolve, reject) => {
//   console.log('I am a Promise');

//   reject('Unsuccess')
// })


console.log("Work Started");
let promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    console.log("I am started new work");
    
    resolve('work is done')
  }, 3000);
})


