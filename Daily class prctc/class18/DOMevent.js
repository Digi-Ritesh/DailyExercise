// AddEventListeners--
// syntax-- location.addEventListeners("event", callback fn/ arrow fn)

// click, dblclick
// mouseenter, mouseleave,mousemove


//  1.
//  1.   let btn = document.querySelectorAll('button')

//  for (b of btn) {
//   b.addEventListener("click" , (() => {
//     console.log('click')
//   }))
// }


//  2.
//  2.    let head = document.querySelector('h3')
// let div = document.querySelector('div')
// let btn = document.querySelector('button')

// function getRandomColor() {
//   // format of color= rgb( red,green, blue)
//   // from 0 to 255
//   // math.random()-- for random number
//   // math.random()*255+1 -- for selection of random color format
//   // math.floor()-- for put value in only non point form
//   // math.floor(math.random()*255) +1 

//   let red = Math.floor(Math.random() * 255) + 1
//   let green = Math.floor(Math.random() * 255) + 1
//   let blue = Math.floor(Math.random() * 255) + 1

//   let color = `rgb(${red},${green},${blue})`
//   return color

// }

// btn.addEventListener('click', (() => {
//   let color = getRandomColor()
//   head.innerText = color

//   div.style.backgroundColor = color
// }))


//  3.  
let form= document.querySelector('form')
form.addEventListener('submit',((event)=>{
event.preventDefault() 
}))

let btn= document.querySelector('button')

let inp= document.querySelector('#frm')

let p= document.querySelector('p')

btn.addEventListener('click',(()=>{
  console.dir(inp)
  let frm= inp.value

  p.innerText=frm
}))

  
