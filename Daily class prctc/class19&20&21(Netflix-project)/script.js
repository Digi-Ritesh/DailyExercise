// $(document).ready(() => {
//   console.log("Ready");
// })


$(document).ready(function () {
  $('.que-title').click(function () {
    // Toggle
    $(this).next('.que-ans').slideToggle()

    // slidUp
    $('.que-ans').not($(this).next('.que-ans')).slideUp()
  })
})