// /**
// * Template Name: iPortfolio
// * Template URL: https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/
// * Updated: Jun 29 2024 with Bootstrap v5.3.3
// * Author: BootstrapMade.com
// * License: https://bootstrapmade.com/license/
// */

// (function() {
//   "use strict";

//   /**
//    * Header toggle
//    */
//   const headerToggleBtn = document.querySelector('.header-toggle');

//   function headerToggle() {
//     document.querySelector('#header').classList.toggle('header-show');
//     headerToggleBtn.classList.toggle('bi-list');
//     headerToggleBtn.classList.toggle('bi-x');
//   }
//   headerToggleBtn.addEventListener('click', headerToggle);

//   /**
//    * Hide mobile nav on same-page/hash links
//    */
//   document.querySelectorAll('#navmenu a').forEach(navmenu => {
//     navmenu.addEventListener('click', () => {
//       if (document.querySelector('.header-show')) {
//         headerToggle();
//       }
//     });

//   });

//   /**
//    * Toggle mobile nav dropdowns
//    */
//   document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
//     navmenu.addEventListener('click', function(e) {
//       e.preventDefault();
//       this.parentNode.classList.toggle('active');
//       this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
//       e.stopImmediatePropagation();
//     });
//   });

//   /**
//    * Preloader
//    */
//   const preloader = document.querySelector('#preloader');
//   if (preloader) {
//     window.addEventListener('load', () => {
//       preloader.remove();
//     });
//   }

//   /**
//    * Scroll top button
//    */
//   let scrollTop = document.querySelector('.scroll-top');

//   function toggleScrollTop() {
//     if (scrollTop) {
//       window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
//     }
//   }
//   scrollTop.addEventListener('click', (e) => {
//     e.preventDefault();
//     window.scrollTo({
//       top: 0,
//       behavior: 'smooth'
//     });
//   });

//   window.addEventListener('load', toggleScrollTop);
//   document.addEventListener('scroll', toggleScrollTop);

//   /**
//    * Animation on scroll function and init
//    */
//   function aosInit() {
//     AOS.init({
//       duration: 600,
//       easing: 'ease-in-out',
//       once: true,
//       mirror: false
//     });
//   }
//   window.addEventListener('load', aosInit);

//   /**
//    * Init typed.js
//    */
//   const selectTyped = document.querySelector('.typed');
//   if (selectTyped) {
//     let typed_strings = selectTyped.getAttribute('data-typed-items');
//     typed_strings = typed_strings.split(',');
//     new Typed('.typed', {
//       strings: typed_strings,
//       loop: true,
//       typeSpeed: 100,
//       backSpeed: 50,
//       backDelay: 2000
//     });
//   }

//   /**
//    * Initiate Pure Counter
//    */
//   new PureCounter();

//   /**
//    * Animate the skills items on reveal
//    */
//   let skillsAnimation = document.querySelectorAll('.skills-animation');
//   skillsAnimation.forEach((item) => {
//     new Waypoint({
//       element: item,
//       offset: '80%',
//       handler: function(direction) {
//         let progress = item.querySelectorAll('.progress .progress-bar');
//         progress.forEach(el => {
//           el.style.width = el.getAttribute('aria-valuenow') + '%';
//         });
//       }
//     });
//   });

//   /**
//    * Initiate glightbox
//    */
//   const glightbox = GLightbox({
//     selector: '.glightbox'
//   });

//   /**
//    * Init isotope layout and filters
//    */
//   document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
//     let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
//     let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
//     let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

//     let initIsotope;
//     imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
//       initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
//         itemSelector: '.isotope-item',
//         layoutMode: layout,
//         filter: filter,
//         sortBy: sort
//       });
//     });

//     isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
//       filters.addEventListener('click', function() {
//         isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
//         this.classList.add('filter-active');
//         initIsotope.arrange({
//           filter: this.getAttribute('data-filter')
//         });
//         if (typeof aosInit === 'function') {
//           aosInit();
//         }
//       }, false);
//     });

//   });

//   /**
//    * Init swiper sliders
//    */
//   function initSwiper() {
//     document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
//       let config = JSON.parse(
//         swiperElement.querySelector(".swiper-config").innerHTML.trim()
//       );

//       if (swiperElement.classList.contains("swiper-tab")) {
//         initSwiperWithCustomPagination(swiperElement, config);
//       } else {
//         new Swiper(swiperElement, config);
//       }
//     });
//   }

//   window.addEventListener("load", initSwiper);

//   /**
//    * Correct scrolling position upon page load for URLs containing hash links.
//    */
//   window.addEventListener('load', function(e) {
//     if (window.location.hash) {
//       if (document.querySelector(window.location.hash)) {
//         setTimeout(() => {
//           let section = document.querySelector(window.location.hash);
//           let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
//           window.scrollTo({
//             top: section.offsetTop - parseInt(scrollMarginTop),
//             behavior: 'smooth'
//           });
//         }, 100);
//       }
//     }
//   });

//   /**
//    * Navmenu Scrollspy
//    */
//   let navmenulinks = document.querySelectorAll('.navmenu a');

//   function navmenuScrollspy() {
//     navmenulinks.forEach(navmenulink => {
//       if (!navmenulink.hash) return;
//       let section = document.querySelector(navmenulink.hash);
//       if (!section) return;
//       let position = window.scrollY + 200;
//       if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
//         document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
//         navmenulink.classList.add('active');
//       } else {
//         navmenulink.classList.remove('active');
//       }
//     })
//   }
//   window.addEventListener('load', navmenuScrollspy);
//   document.addEventListener('scroll', navmenuScrollspy);

// })();

(function() {
  "use strict";

  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.header-toggle');

  function headerToggle() {
    document.querySelector('#header').classList.toggle('header-show');
    headerToggleBtn.classList.toggle('bi-list');
    headerToggleBtn.classList.toggle('bi-x');
  }
  headerToggleBtn.addEventListener('click', headerToggle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);


  // =======================================================
  // Contact Formspree & Geolocation Functionality (NEW)
  // =======================================================
  
  // Get elements
  const form = document.getElementById('contactForm');
  
  // Check if the form exists before trying to initialize the script
  if (form) {
    const submitButton = document.getElementById('submit-btn');
    const loadingDiv = document.querySelector('.loading');
    const errorMessageDiv = document.querySelector('.error-message');
    const sentMessageDiv = document.querySelector('.sent-message');
    const getLocationBtn = document.getElementById('get-location-btn');
    const locationStatus = document.getElementById('location-status');
    const locationDisplay = document.getElementById('location-display');
    const locationText = document.getElementById('location-text');
    
    // --- 1. Geolocation Functionality ---
    if (getLocationBtn) {
        getLocationBtn.addEventListener('click', () => {
            if (navigator.geolocation) {
                locationStatus.textContent = 'Searching for location...';
                getLocationBtn.disabled = true;
                
                navigator.geolocation.getCurrentPosition(
                    position => {
                        const { latitude, longitude, accuracy } = position.coords;

                        // Update hidden fields
                        document.getElementById('latitude').value = latitude;
                        document.getElementById('longitude').value = longitude;
                        document.getElementById('location_accuracy').value = accuracy;
                        document.getElementById('location_address').value = `Lat: ${latitude.toFixed(5)}, Lon: ${longitude.toFixed(5)}`;
                        
                        // Update UI
                        locationStatus.textContent = 'Location shared!';
                        locationStatus.style.color = 'green';
                        locationText.textContent = `GPS Data Recorded (Accuracy: ${accuracy.toFixed(0)}m)`;
                        locationDisplay.style.display = 'block';
                        getLocationBtn.style.display = 'none'; // Hide the button once shared
                    },
                    error => {
                        console.error("Geolocation error:", error);
                        // Clear hidden fields on failure
                        document.getElementById('latitude').value = '';
                        document.getElementById('longitude').value = '';
                        document.getElementById('location_accuracy').value = '';
                        
                        // Update UI
                        locationStatus.textContent = 'Location access denied or failed.';
                        locationStatus.style.color = 'red';
                        getLocationBtn.disabled = false;
                    },
                    { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
                );
            } else {
                locationStatus.textContent = 'Geolocation is not supported by this browser.';
                locationStatus.style.color = 'orange';
            }
        });
    }

    // --- 2. Formspree Submission Handler ---
    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        // Client-side required validation (browser native validation handled by 'required' attribute)
        if (!form.checkValidity()) {
            // If form is invalid, browser shows native error messages. Stop execution.
            return;
        }

        // Reset status messages
        if (errorMessageDiv) errorMessageDiv.style.display = 'none';
        if (sentMessageDiv) sentMessageDiv.style.display = 'none';

        // Show loading message
        if (loadingDiv) loadingDiv.style.display = 'block';
        if (submitButton) submitButton.disabled = true;

        const data = new FormData(form);
        const action = event.target.action;

        try {
            const response = await fetch(action, {
                method: 'POST',
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (loadingDiv) loadingDiv.style.display = 'none';
            if (submitButton) submitButton.disabled = false;

            if (response.ok) {
                // Forcefully clear and hide error message on success to prevent phantom messages
                if (errorMessageDiv) {
                    errorMessageDiv.textContent = '';
                    errorMessageDiv.style.display = 'none'; 
                }
                
                if (sentMessageDiv) sentMessageDiv.style.display = 'block';
                form.reset(); // Clear the form fields on success
                
                // Reset location status
                if (getLocationBtn) {
                    getLocationBtn.style.display = 'inline-block';
                    getLocationBtn.disabled = false;
                }
                if (locationStatus) locationStatus.textContent = '';
                if (locationDisplay) locationDisplay.style.display = 'none';
                document.getElementById('location_address').value = 'Location not shared';

            } else {
                const errorData = await response.json();
                let message = errorData.error || "An unknown error occurred during submission.";
                if (errorMessageDiv) {
                    errorMessageDiv.textContent = message;
                    errorMessageDiv.style.display = 'block';
                }
            }

        } catch (error) {
            console.error("Fetch error:", error);
            if (loadingDiv) loadingDiv.style.display = 'none';
            if (submitButton) submitButton.disabled = false;
            if (errorMessageDiv) {
                errorMessageDiv.textContent = 'Network error: Could not connect to the submission server.';
                errorMessageDiv.style.display = 'block';
            }
        }
    });
  } // End if (form) check

})();