// load the shared navigation bar (nav.html), then wire up the mobile menu
$('#nav-placeholder').load('nav.html', function() {
    $('.mobile-menu').hide()

    // toggle mobile menu
    $('.mobile-menu-toggle').on('click', function(e) {
        e.preventDefault()
        e.stopPropagation()
        $('.mobile-menu').show()
    })
})

$('body').on('click', function() {
    $('.mobile-menu').hide()
})
