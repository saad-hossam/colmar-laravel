$(".owl-carousel").owlCarousel({
    autoPlay: 3000,
    items: 4,
    itemsDesktop: [1199, 3],
    itemsDesktopSmall: [979, 3],
    center: false,   // ← تعطيل
    nav: true,
    loop: true,
    rtl: true,
    responsive: {
        600: { items: 4 }
    }
});