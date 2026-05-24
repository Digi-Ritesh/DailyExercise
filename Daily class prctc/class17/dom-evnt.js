let btn = document.querySelectorAll('button')

// by function call
// function hello(){
//   console.log('hello from Rites');
//   }


// by console
// btn.onclick=hello;
//  console.log('hello from Rites');

//  by arrow function
// btn.onclick = () => {
//   console.log('hello i am Rites');
// }

// for of b  loop
for(b of btn){
  b.onclick=()=> {
    console.log('Button is clicked');
  
  }
}