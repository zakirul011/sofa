(function ($) {
	"use strict";

	/*=========================
	PRELOADER JS
	===========================*/

	// price range	   
	$(document).ready(function () {
		if (document.getElementById("slider-range") != null) {
		   $(".noUi-handle").on("click", function () {
			  $(this).width(50);
		   });
		   var rangeSlider = document.getElementById("slider-range");
		   var moneyFormat = wNumb({
			  decimals: 0,
			  thousand: ",",
			  prefix: "$",
		   });
		   noUiSlider.create(rangeSlider, {
			  start: [10, 2000],
			  step: 1,
			  range: {
				 min: [10],
				 max: [5000],
			  },
			  format: moneyFormat,
			  connect: true,
		   });
  
		   // Set visual min and max values and also update value hidden form inputs
		//    rangeSlider.noUiSlider.on("update", function (values, handle) {
		// 	  document.getElementById("slider-range-value1").innerHTML =
		// 		 values[0];
		// 	  document.getElementById("slider-range-value2").innerHTML =
		// 		 values[1];
		// 	  document.getElementsByName("min-value").value = moneyFormat.from(
		// 		 values[0]
		// 	  );
		// 	  document.getElementsByName("max-value").value = moneyFormat.from(
		// 		 values[1]
		// 	  );
		//    });
		}
	});
  


	/*=========================
	magnificPopup image JS
	===========================*/
	$('.video-btn').magnificPopup({
		type: 'iframe'
	});

	$('.popup-preview').magnificPopup({
		type: 'image'
	});

	$('.app-preview-tab').magnificPopup({
		type: 'image',
		gallery: {
			enabled: true,
		}
	});


  // responsive menu
  const resBar = document.querySelectorAll(
    ".humberger-bar, .resonsive-slide-overlay"
  );
  resBar.forEach((btn) => {
    btn.addEventListener("click", () => {
      for (let i = 0; i < resBar.length; i++) {
        resBar[i].classList.toggle("active");
      }
      document.querySelector(".resonsive-slide").classList.toggle("active");
    });
  });

  // if has child
  const listItem = document.querySelectorAll(".responsive-menu ul li");
  listItem.forEach((item) => {
    if (item.contains(item.querySelector("ul"))) {
      item.classList.add("has-child");
      item.querySelector("a").addEventListener("click", (e) => {
        e.preventDefault();
      });
    }
  });

  // responsive menu clicking event
  const responsiveMenuLink = document.querySelectorAll(
    ".responsive-menu ul li.has-child"
  );
  responsiveMenuLink.forEach((link) => {
    link.addEventListener("click", () => {
      let submenu = document.querySelector(".submenu");
      link.classList.toggle("active");
      submenu.classList.toggle("active");

      if (submenu.style.maxHeight) {
        submenu.style.maxHeight = null;
      } else {
        submenu.style.maxHeight = submenu.scrollHeight + 10 + "px";
      }
    });
  });

	
   // niceSelect
   $("select").niceSelect();

// sticky

  var wind = $(window);
  var sticky = $(".header-area");
  var headerHeight;

  window.addEventListener('resize', ()=>{
	  doubleAction()
  })
  window.addEventListener('load', ()=>{
	  doubleAction()
  })
  function doubleAction() {
	headerHeight = sticky.height()
  	$(".header-holder").css('height', headerHeight)
  }
  wind.on("scroll", function () {
    var scroll = wind.scrollTop();
    if (scroll < 150) {
      sticky.removeClass("sticky");
    } else {
      sticky.addClass("sticky");
    }
  });

	
})(jQuery);