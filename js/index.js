$(function () {
    let tagOTB = $('.sec4 .product .tag').offset().top + $('.sec4 .product .tag').outerHeight()

    $(window).scroll(function () {

        if ($(window).scrollTop() + $(window).height() >= tagOTB) {
            $('.sec5 .hidden-animate').addClass('animate__animated animate__bounceInLeft animate__delay-2s')
        } else {
            $('.sec5 .hidden-animate').removeClass('animate__animated animate__bounceInLeft animate__delay-2s')
        }
    })
})

// 햄부기
const $toggle = $('#menuToggle');
const $gnb = $('.gnb');

$toggle.on('click', function () {
    $gnb.toggleClass('open');
});

$('.gnb .has-sub > a').on('click', function (e) {
    if (window.matchMedia('(max-width:1024px)').matches) {
        e.preventDefault();
        $(this).parent().toggleClass('open-sub');
    }
});