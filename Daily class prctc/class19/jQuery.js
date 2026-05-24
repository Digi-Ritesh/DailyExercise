// jQuery-- make code easy, write less do more
// syntax
// $('selector').action(callback)

// $(document).ready(()=>{
//   console.log('jquery is ready');
//   })

// 1.
// $('button').click(() => {
//   console.log("button is clicked");
// })

$('#hide').click(() => {
  $('div').hide(1000, () => {
    console.log('Hide button is clicked');
  })
})


$('#show').click(() => {
  $('div').show(3000, () => {
    console.log('Show button is clicked');
  })
})


$('#fadeout').click(() => {
  $('div').fadeOut(5000, () => {
    console.log('FadeOut button is clicked');
  })
})

$('#fadein').click(() => {
  $('div').fadeIn(5000, () => {
    console.log('FadeIN button is clicked');
  })
})


$('#fadeto').click(() => {
  $('div').fadeTo(5000, 0.3, () => {
    console.log('FadeTo button is clicked');
  })
})

$('#fadetoggle').click(() => {
  $('div').fadeToggle(() => {
    console.log('FadeToggle button is clicked');
  })
})


$('#slideup').click(() => {
  $('div').slideUp(() => {
    console.log('SlideUP is done');
  })
})

$('#slidedown').click(() => {
  $('div').slideDown(() => {
    console.log('SlideDown is done');
  })
})

  $('#slidetoggle').click(() => {
    $('div').slideToggle(() => {
      console.log('SlideToggle is done');
    })
  })


  // Animate
  $('.animate').click(()=>{
    $('.div').animate({
      "height": "+=200px",
      "width":"+=200px",
      "border": "4px solid black",
      "opacity": "-=0.2"
    })
  })