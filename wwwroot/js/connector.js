



'use strict';

(function ($) {

   
    $(window).on('load', function () {
        $(".loader").fadeOut();
        $("#preloder").delay(200).fadeOut("slow");

       
        $('.certfilter li').on('click', function () {
            $('.certfilter li').removeClass('active');
            $(this).addClass('active');
        });
        if ($('.portfoliogal').length > 0) {
            var containerEl = document.querySelector('.portfoliogal');
            var mixer = mixitup(containerEl);
        }
    });

    // Keep the loading screen from remaining visible if a non-critical asset is slow.
    setTimeout(function () {
        $("#preloder").stop(true, true).fadeOut(300);
    }, 2500);

  
    $('.set-bg').each(function () {
        var bg = $(this).data('setbg');
        $(this).css('background-image', 'url(' + bg + ')');
    });

    $('.certificate-lightbox').magnificPopup({
        type: 'image',
        gallery: { enabled: true },
        closeOnBgClick: true,
        enableEscapeKey: true,
        showCloseBtn: true,
        closeBtnInside: false,
        image: { titleSrc: 'data-title' }
    });

    $('.project-media').each(function () {
        var $preview = $(this);
        var images = $preview.find('img').map(function () {
            return {
                src: this.src,
                title: this.alt
            };
        }).get();

        if (!images.length) {
            return;
        }

        function openGallery() {
            $.magnificPopup.open({
                items: images,
                type: 'image',
                gallery: { enabled: images.length > 1 },
                closeOnBgClick: true,
                enableEscapeKey: true,
                showCloseBtn: true,
                closeBtnInside: false,
                image: { titleSrc: 'title' }
            });
        }

        $preview
            .attr({ role: 'button', tabindex: 0, 'aria-label': 'Open project images' })
            .on('click', openGallery)
            .on('keydown', function (event) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openGallery();
                }
            });
    });

 

  
    $(".mobile-menu").slicknav({
        prependTo: '#mobile-menu-wrap',
        allowParentLinks: true
    });

 
    $('.visualSlider').owlCarousel({
        loop: true,
        dots: true,
        mouseDrag: false,
        animateOut: 'fadeOut',
        animateIn: 'fadeIn',
        items: 1,
        margin: 0,
        smartSpeed: 1200,
        autoHeight: false,
        autoplay: true,
    });

var dot = $('.visualSlider .owl-dot');
dot.each(function () {
    $(this).text('');
});


  
    $(".programmingquotes").owlCarousel({
        loop: true,
        margin: 0,
        items: 3,
        dots: true,
        dotsEach: 2,
        smartSpeed: 1200,
        autoHeight: false,
        autoplay: true,
        responsive: {
            992: {
                items: 3
            },
            768: {
                items: 2
            },
            320: {
                items: 1
            }
        }
    });

   
    $(".quotesSlider").owlCarousel({
        loop: true,
        margin: 0,
        items: 3,
        dots: true,
        dotsEach: 2,
        smartSpeed: 1200,
        autoHeight: false,
        autoplay: true,
        responsive: {
            992: {
                items: 3
            },
            768: {
                items: 2
            },
            320: {
                items: 1
            }
        }
    });

 
    $(".logocarouselfooter").owlCarousel({
        loop: true,
        margin: 100,
        items: 6,
        dots: false,
        smartSpeed: 1200,
        autoHeight: false,
        autoplay: true,
        responsive: {
            992: {
                items: 5
            },
            768: {
                items: 4
            },
            480: {
                items: 3
            },
            320: {
                items: 2
            }
        }
    });


})(jQuery);
