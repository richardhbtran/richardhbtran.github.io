/*
	Photon by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function($) {

	var	$window = $(window),
		$body = $('body');

	// Breakpoints.
		breakpoints({
			xlarge:   [ '1141px',  '1680px' ],
			large:    [ '981px',   '1140px' ],
			medium:   [ '737px',   '980px'  ],
			small:    [ '481px',   '736px'  ],
			xsmall:   [ '321px',   '480px'  ],
			xxsmall:  [ null,      '320px'  ]
		});

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 100);
		});

	// Scrolly.
		$('.scrolly').scrolly();

	// Drawing carousel.
		var $drawingCarousel = $('.drawing-carousel');

		$drawingCarousel.each(function() {
			var $carousel = $(this),
				$track = $carousel.find('.drawing-carousel-track'),
				$slides = $track.find('.drawing-slide'),
				currentSlide = 0;

			function showSlide(index) {
				if (index < 0) index = $slides.length - 1;
				if (index >= $slides.length) index = 0;
				currentSlide = index;
				$track.css('transform', 'translateX(-' + (currentSlide * 100) + '%)');
			}

			$carousel.find('.drawing-carousel-prev').on('click', function() {
				showSlide(currentSlide - 1);
			});

			$carousel.find('.drawing-carousel-next').on('click', function() {
				showSlide(currentSlide + 1);
			});
		});

})(jQuery);