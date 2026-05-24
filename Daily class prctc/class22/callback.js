// callback << promise << await

// nested callback -> callback-hell      (yah ek callback process hai jo callback ke a-ndr ek aur callback function ko call krt hai)

function getData(data, nextData) {
  setTimeout(() => {
    console.log("Data:", data);

    if (nextData) {
      nextData()
    }
  }, 1000)
}

getData(200, () => {
  console.log("Getting Data");

  getData(400, () => {
    console.log("Getting Data");

    getData(600, () => {
      console.log("Getting Data");

      getData(800, () => {
        console.log("Data finished");
      })
    })
  })
})

