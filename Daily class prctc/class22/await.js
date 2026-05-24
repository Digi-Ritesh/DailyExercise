// callback << promise << await

// await promise aur callback se bhi jda better hai.

// await hms async ke sth kam krt hai. bin async ke await kbh bhi kam nhi kr skt. await sab process ko kam aur code ko asn kr det hai. 

function getData(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Data:", data);
      resolve('success')
    }, 3000);
  })
}

function getData1(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Data:", data);
      reject('unsuccess')
    }, 3000);
  })
}

async function democall() {
  console.log("fetch1");
  await getData(101)

  console.log("fetch2");
  await getData(102)

  try {
    console.log("fetch");
    await getData1(100)
  }

  catch {
    console.log("Something fetch wrong");

  }

  console.log("fetch3");
  await getData(103)

  console.log("fetch4");
  await getData(104)

  console.log("fetch5");
  await getData(105)

}
 democall()