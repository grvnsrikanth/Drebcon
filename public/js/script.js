//COUNTER-SECTION IN-VIEW
(function ($) {
    $(function () {
        var section = document.querySelector('.counter-section');
        var hasEntered = false;
        if (! section)
            return;

        var initAnimate = (window.scrollY + window.innerHeight) >= section.offsetTop;
        if (initAnimate && !hasEntered) {
            hasEntered = true;
            counterActivate();
        }

        window.addEventListener('scroll', (e) => {
            var shouldAnimate = (window.scrollY + window.innerHeight) >= section.offsetTop;

            if (shouldAnimate && !hasEntered) {
                hasEntered = true;
                counterActivate();
            }
        });
        function counterActivate() {
            $('.counter-count .count').each(function () {
                $(this).prop('Counter', 0).animate({
                    Counter: $(this).text()
                }, {
                    duration: 4000,
                    easing: 'swing',
                    step: function (now) {
                        $(this).text(Math.ceil(now), 3);
                    }
                });
            });
        }

        
    }); // END OF DOCUMENT READY
})(jQuery);
