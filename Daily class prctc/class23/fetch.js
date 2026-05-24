// Fetch API--> fetch api provide you the working of request/response means the data can be used or get by hitting the request and then on that req you will get the response .
// API-- Application Programming Interface

// browser-> google.com-> req-> hit to server-> response-> google page open.

// fetch() method is used to fetch the resource(Data). 

// syntax--> let promise= fetch(url,[option])

// JSON formate use hot-a hai jo data ko Array ya Object literals formate me store krt hai.
//  Array-> key:values -->    
// Object literals-->

// JSON()-> method-> return a promise that resolve the response-> formate the body text. 

let heading = document.querySelector('#heading')
let price = document.querySelector('#price')
let btn = document.querySelector('.btn')
let img = document.querySelector('#img')

let inp = document.querySelector('#user')


// let id = parseInt(prompt("Enter your ID"))



const getData = async () => {

  console.log("Fetching Data");

  let id = inp.value

  if (!id) {
    alert("Enter your product id")
    return
  }
  const url = `https://fakestoreapi.com/products/${id}`

  try {
    // res(response) ke and-r url ki api JS ke through fetch kr liy 
    let res = await fetch(url)

    // res normal formate se --> json me krn ke liy 
    let data = await res.json()

    console.log(data);
    // console.log("Price:" +data.price);
    heading.innerHTML = data.title
    price.innerHTML = data.price
    img.src = data.image
  }

  catch {
    console.log("Error");

  }

}

btn.addEventListener('click', getData)