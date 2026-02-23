document.querySelector('.filters').addEventListener('click', function (event) {
  event.preventDefault();
  if (event.target.closest('.navLink')) {
    const isActive = event.target.matches('.active');
    for (const current of document.querySelectorAll('.filters .navLink.active')) {
      current.classList.remove('active');
    }
    for (const current of document.querySelectorAll('.filter.block')) {
      current.classList.remove('block');
    }
    event.target.classList.toggle('active', !isActive);
    if (!isActive) {
      document.querySelector(event.target.getAttribute('href')).classList.add('block');
    }
  }
});

$(document).ready(function(){


  $(".mobile-sub-menu").hide();
	
	
	$('#mobil-w > li > a').click(function () {
		var $ul = $(this).siblings('ul');
		if ($ul.length > 0) {
				$ul.slideToggle(600);
				$(".mobile-sub-menu").not($ul).slideUp(400);
				return false;
		}
	});
});

// Gallery image hover
$( ".img-wrapper" ).hover(
  function() {
    $(this).find(".img-overlay").animate({opacity: 1}, 600);
  }, function() {
    $(this).find(".img-overlay").animate({opacity: 0}, 600);
  }
);

// Lightbox
var $overlay = $('<div id="overlay"></div>');
var $image = $("<img>");
var $prevButton = $('<div id="prevButton"><i class="fa fa-chevron-left"></i></div>');
var $nextButton = $('<div id="nextButton"><i class="fa fa-chevron-right"></i></div>');
var $exitButton = $('<div id="exitButton"><i class="fa fa-times"></i></div>');

// Add overlay
$overlay.append($image).prepend($prevButton).append($nextButton).append($exitButton);
$("#gallery").append($overlay);

// Hide overlay on default
$overlay.hide();

// When an image is clicked
$(".img-overlay").click(function(event) {
  // Prevents default behavior
  event.preventDefault();
  // Adds href attribute to variable
  var imageLocation = $(this).prev().attr("href");
  // Add the image src to $image
  $image.attr("src", imageLocation);
  // Fade in the overlay
  $overlay.fadeIn("slow");
});

// When the overlay is clicked
$overlay.click(function() {
  // Fade out the overlay
  $(this).fadeOut("slow");
});

// When next button is clicked
$nextButton.click(function(event) {
  // Hide the current image
  $("#overlay img").hide();
  // Overlay image location
  var $currentImgSrc = $("#overlay img").attr("src");
  // Image with matching location of the overlay image
  var $currentImg = $('#image-gallery img[src="' + $currentImgSrc + '"]');
  // Finds the next image
  var $nextImg = $($currentImg.closest(".image").next().find("img"));
  // All of the images in the gallery
  var $images = $("#image-gallery img");
  // If there is a next image
  if ($nextImg.length > 0) { 
    // Fade in the next image
    $("#overlay img").attr("src", $nextImg.attr("src")).fadeIn(800);
  } else {
    // Otherwise fade in the first image
    $("#overlay img").attr("src", $($images[0]).attr("src")).fadeIn(800);
  }
  // Prevents overlay from being hidden
  event.stopPropagation();
});

// When previous button is clicked
$prevButton.click(function(event) {
  // Hide the current image
  $("#overlay img").hide();
  // Overlay image location
  var $currentImgSrc = $("#overlay img").attr("src");
  // Image with matching location of the overlay image
  var $currentImg = $('#image-gallery img[src="' + $currentImgSrc + '"]');
  // Finds the next image
  var $nextImg = $($currentImg.closest(".image").prev().find("img"));
  // Fade in the next image
  $("#overlay img").attr("src", $nextImg.attr("src")).fadeIn(800);
  // Prevents overlay from being hidden
  event.stopPropagation();
});

// When the exit button is clicked
$exitButton.click(function() {
  // Fade out the overlay
  $("#overlay").fadeOut("slow");
});
$(window).on('scroll', function () {
  if ($(window).scrollTop() >= 80) {
    $('.header-bottom').addClass('fixed');
    //   console.log("tre");
  } else {
    $('.header-bottom').removeClass('fixed');
  }
});
var swiper = new Swiper(".mainSwiper", {
  speed: 950,
  pagination: {
    el: ".slide-swiper-pagination",
    clickable: true,
  },

});
var swiper = new Swiper(".infoSwiper", {
  navigation: {
    nextEl: ".info-next",
    prevEl: ".info-prev",
  },
  speed: 950,

});
var swiper = new Swiper(".blogSwiper", {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  speed: 950,
  autoplay: {
    delay: 5000,
  },
  loopFillGroupWithBlank: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".blog-next",
    prevEl: ".blog-prev",
  },
  breakpoints: {
    0:{
      slidesPerView: 1
    },
    576: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2
    },
    992: {
      slidesPerView: 3
    },
    1400: {
      slidesPerView: 3
    }
  }
});
var swiper = new Swiper(".referenceSwiper", {
  slidesPerView: 5,
  spaceBetween: 30,
  loop: true,
  speed: 950,
  autoplay: {
    delay: 5000,
  },
  loopFillGroupWithBlank: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".reference-next",
    prevEl: ".reference-prev",
  },
  breakpoints: {
    0:{
      slidesPerView: 2
    },
    576: {
      slidesPerView: 3
    },
    768: {
      slidesPerView: 4
    },
    992: {
      slidesPerView: 5
    },
    1400: {
      slidesPerView: 5
    }
  }
});


var swiper = new Swiper(".productSwiper", {
  slidesPerView: 4,
  spaceBetween: 30,
  loop: true,
  speed: 950,
  autoplay: {
    delay: 5000,
  },
  loopFillGroupWithBlank: true,
  pagination: {
    el: ".product-swiper-pagination ",
    clickable: true,
  },

  breakpoints: {
    0:{
      slidesPerView: 1
    },
    576: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 3
    },
    992: {
      slidesPerView: 4
    },
    1400: {
      slidesPerView: 4
    }
  }
});
var swiper = new Swiper(".searchSwiper", {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  speed: 950,
  autoplay: {
    delay: 5000,
  },
  loopFillGroupWithBlank: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".search-next",
    prevEl: ".search-prev",
  },
  breakpoints: {
    0:{
      slidesPerView: 1
    },
    576: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2
    },
    992: {
      slidesPerView: 3
    },
    1400: {
      slidesPerView: 3
    }
  }
});

const items = document.querySelectorAll("ul li");
const products = document.querySelectorAll(".products .product");

items.forEach((item) => {
  // Active
  item.addEventListener("click", () => {
    items.forEach((item) => {
      item.classList.remove("active");
    });
    item.classList.add("active");

    // Filter
    const valueAttr = item.getAttribute("data-filter");
    products.forEach((item) => {
      item.style.display = "none";
      if (
        item.getAttribute("data-filter").toLowerCase() ==
          valueAttr.toLowerCase() ||
        valueAttr == "all"
      ) {
        item.style.display = "flex";
      }
    });
  });
});
const openButton = document.querySelector('#open-btn')
const closeButton = document.querySelector('#close-btn')
const modalContainer = document.querySelector('#modal-container')

openButton.addEventListener('click',function(){

    modalContainer.style.display = 'block';
    
})

closeButton.addEventListener('click', () => {

    modalContainer.style.display = 'none';

})

window.addEventListener('click', (e)=> {

    if(e.target === modalContainer){

        modalContainer.style.display = 'none';

    }
    //console.log(e.target)
})
/* ---- particles.js config ---- */

particlesJS("particles-js", {
  "particles": {
    "number": {
      "value": 50,
      "density": {
        "enable": true,
        "value_area":200
      }
    },
    "color": {
      "value": ["#fff", "#fff", "#fff", "#fff"]
    },
    
    "shape": {
      "type": "circle",
      "stroke": {
        "width": 0,
        "color": "#fff"
      },
      "polygon": {
        "nb_sides": 9
      },
      "image": {
        "src": "img/github.svg",
        "width": 100,
        "height": 100
      }
    },
    "opacity": {
      "value": 0.8,
      "random": false,
      "anim": {
        "enable": false,
        "speed": 1,
        "opacity_min": 0.9,
        "sync": false
      }
    },
    "size": {
      "value": 1,
      "random": true,
      "anim": {
        "enable": false,
        "speed": 40,
        "size_min": 0.9,
        "sync": false
      }
    },
    "line_linked": {
      "enable": true,
      "distance": 50,
      "color": "#fbfbfb",
      "opacity": 0.4,
      "width": 1
    },
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": {
        "enable": true,
        "mode": "grab"
      },
      "onclick": {
        "enable": false
      },
      "resize": true
    },
    "modes": {
      "grab": {
        "distance": 300,
        "line_linked": {
          "opacity": 1
        }
      },
      "bubble": {
        "distance": 400,
        "size": 40,
        "duration": 2,
        "opacity": 8,
        "speed": 3
      },
      "repulse": {
        "distance": 200,
        "duration": 0.4
      },
      "push": {
        "particles_nb": 9
      },
      "remove": {
        "particles_nb": 9
      }
    }
  },
  "retina_detect": true
});


particlesJS("particles-js2", {
  "particles": {
    "number": {
      "value": 300,
      "density": {
        "enable": true,
        "value_area":1000
      }
    },
    "color": {
      "value": ["#0099A8", "#E08433", "#006580", "#33b1f8"]
    },
    
    "shape": {
      "type": "circle",
      "stroke": {
        "width": 0,
        "color": "#fff"
      },
      "polygon": {
        "nb_sides": 5
      },
      "image": {
        "src": "img/github.svg",
        "width": 100,
        "height": 100
      }
    },
    "opacity": {
      "value": 0.6,
      "random": false,
      "anim": {
        "enable": false,
        "speed": 1,
        "opacity_min": 0.1,
        "sync": false
      }
    },
    "size": {
      "value": 2,
      "random": true,
      "anim": {
        "enable": false,
        "speed": 40,
        "size_min": 0.1,
        "sync": false
      }
    },
    "line_linked": {
      "enable": true,
      "distance": 120,
      "color": "#0099A8",
      "opacity": 0.4,
      "width": 1
    },
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": {
        "enable": true,
        "mode": "grab"
      },
      "onclick": {
        "enable": false
      },
      "resize": true
    },
    "modes": {
      "grab": {
        "distance": 140,
        "line_linked": {
          "opacity": 1
        }
      },
      "bubble": {
        "distance": 400,
        "size": 40,
        "duration": 2,
        "opacity": 8,
        "speed": 3
      },
      "repulse": {
        "distance": 200,
        "duration": 0.4
      },
      "push": {
        "particles_nb": 4
      },
      "remove": {
        "particles_nb": 2
      }
    }
  },
  "retina_detect": true
});
//Video Play Pause Control Start
let playButton = document.getElementById("play_button");
let pauseButton = document.getElementById("pause_button");
playButton.addEventListener("click", function() {
  video.play();
  playButton.classList.add('vplay');
  pauseButton.classList.remove('vpause');
  document.querySelector('html').classList.add('playvideo');
});

pauseButton.addEventListener("click", function() {
	video.pause();
	 playButton.classList.remove('vplay');
  pauseButton.classList.add('vpause');
});
//Video Play Pause Control End
//Video Sound on & off Ctrl Start
let soundOff = document.getElementById("sound-off");
let soundOn = document.getElementById("sound-on");
let soundCtrl = document.querySelector(".sound-ctrl");

soundOff.addEventListener("click", function() {
 video.muted = true;
 soundCtrl.classList.add('soundctrlshow');
});

soundOn.addEventListener("click", function() {
	video.muted = false;
	soundCtrl.classList.remove('soundctrlshow'); 
});
//Video Sound on & off Ctrl End
video.onended = function() {
		document.querySelector('html').classList.remove('playvideo');
	 playButton.classList.remove('vplay');
};
new WOW().init();

function selectOnlyThis(id){
  var myCheckbox = document.getElementsByName("toggle-check");
  
  Array.prototype.forEach.call(myCheckbox,function(el){
    if (id != el)
    {
      el.checked = false;
    }
  });

  if (id.checked == false)
  {
    id.checked = false;
    $('body').css("overflow", "scroll");
  } else
  {
     id.checked = true; 
  } 
  if (id.checked == true)
  {
  $('body').css("overflow", "hidden");
  }
}

