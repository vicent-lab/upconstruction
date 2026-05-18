/**
* Template Name: UpConstruction - v1.3.0
* Template URL: https://bootstrapmade.com/upconstruction-bootstrap-construction-website-template/
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
* Enhanced Edition - More Dynamic & Lively
*/

document.addEventListener('DOMContentLoaded', () => {
  "use strict";

  /**
   * Preloader with fade out animation
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
          preloader.remove();
        }, 500);
      }, 800);
    });
  }

  /**
   * Sticky Header on Scroll
   */
  const header = document.querySelector('#header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
        header.style.backdropFilter = 'blur(15px)';
        header.style.background = 'linear-gradient(135deg, rgba(0,0,0,0.95), rgba(0,0,0,0.98))';
      } else {
        header.classList.remove('scrolled');
        header.style.backdropFilter = 'blur(10px)';
        header.style.background = 'linear-gradient(135deg, rgba(0,0,0,0.3), rgba(0,0,0,0.1))';
      }
    });
  }

  /**
   * Mobile nav toggle with smooth animation
   */
  const mobileNavShow = document.querySelector('.mobile-nav-show');
  const mobileNavHide = document.querySelector('.mobile-nav-hide');

  document.querySelectorAll('.mobile-nav-toggle').forEach(el => {
    el.addEventListener('click', function(event) {
      event.preventDefault();
      mobileNavToogle();
    })
  });

  function mobileNavToogle() {
    const body = document.querySelector('body');
    body.classList.toggle('mobile-nav-active');
    mobileNavShow.classList.toggle('d-none');
    mobileNavHide.classList.toggle('d-none');
    
    // Add animation to navbar
    const navbar = document.querySelector('.navbar');
    if (body.classList.contains('mobile-nav-active')) {
      navbar.style.transform = 'translateX(0)';
      navbar.style.transition = 'transform 0.4s cubic-bezier(0.2, 0.9, 0.4, 1.1)';
    } else {
      navbar.style.transform = 'translateX(100%)';
    }
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navbar a').forEach(navbarlink => {
    if (!navbarlink.hash) return;
    let section = document.querySelector(navbarlink.hash);
    if (!section) return;
    navbarlink.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });
  });

  /**
   * Toggle mobile nav dropdowns with animated indicators
   */
  const navDropdowns = document.querySelectorAll('.navbar .dropdown > a');
  navDropdowns.forEach(el => {
    el.addEventListener('click', function(event) {
      if (document.querySelector('.mobile-nav-active')) {
        event.preventDefault();
        this.classList.toggle('active');
        const dropdownMenu = this.nextElementSibling;
        dropdownMenu.classList.toggle('dropdown-active');
        
        // Animate dropdown height
        if (dropdownMenu.classList.contains('dropdown-active')) {
          dropdownMenu.style.maxHeight = dropdownMenu.scrollHeight + 'px';
          dropdownMenu.style.opacity = '1';
        } else {
          dropdownMenu.style.maxHeight = '0';
          dropdownMenu.style.opacity = '0';
        }
        
        let dropDownIndicator = this.querySelector('.dropdown-indicator');
        dropDownIndicator.classList.toggle('bi-chevron-up');
        dropDownIndicator.classList.toggle('bi-chevron-down');
      }
    });
  });

  /**
   * Enhanced Scroll top button with smooth behavior
   */
  const scrollTop = document.querySelector('.scroll-top');
  if (scrollTop) {
    const togglescrollTop = function() {
      if (window.scrollY > 100) {
        scrollTop.classList.add('active');
        scrollTop.style.transform = 'scale(1)';
      } else {
        scrollTop.classList.remove('active');
        scrollTop.style.transform = 'scale(0)';
      }
    }
    window.addEventListener('load', togglescrollTop);
    document.addEventListener('scroll', togglescrollTop);
    scrollTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /**
   * Animated Counter with scroll trigger
   */
  const animateNumbers = () => {
    const counters = document.querySelectorAll('.purecounter');
    counters.forEach(counter => {
      const updateCounter = () => {
        const target = parseInt(counter.getAttribute('data-purecounter-end'));
        const current = parseInt(counter.innerText);
        const increment = target / 50;
        if (current < target) {
          counter.innerText = Math.ceil(current + increment);
          setTimeout(updateCounter, 20);
        } else {
          counter.innerText = target;
        }
      };
      
      // Trigger animation when element is in viewport
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            updateCounter();
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      
      observer.observe(counter);
    });
  };
  animateNumbers();

  /**
   * Initiate glightbox with enhanced options
   */
  const glightbox = GLightbox({
    selector: '.glightbox',
    touchNavigation: true,
    loop: true,
    autoplayVideos: true,
    zoomable: true,
    draggable: true,
    width: '90vw',
    height: '90vh'
  });

  /**
   * Portfolio isotope and filter with animations
   */
  let portfolionIsotope = document.querySelector('.portfolio-isotope');
  if (portfolionIsotope) {
    let portfolioFilter = portfolionIsotope.getAttribute('data-portfolio-filter') ? portfolionIsotope.getAttribute('data-portfolio-filter') : '*';
    let portfolioLayout = portfolionIsotope.getAttribute('data-portfolio-layout') ? portfolionIsotope.getAttribute('data-portfolio-layout') : 'masonry';
    let portfolioSort = portfolionIsotope.getAttribute('data-portfolio-sort') ? portfolionIsotope.getAttribute('data-portfolio-sort') : 'original-order';

    window.addEventListener('load', () => {
      let portfolioIsotope = new Isotope(document.querySelector('.portfolio-container'), {
        itemSelector: '.portfolio-item',
        layoutMode: portfolioLayout,
        filter: portfolioFilter,
        sortBy: portfolioSort,
        transitionDuration: '0.6s'
      });

      let menuFilters = document.querySelectorAll('.portfolio-isotope .portfolio-flters li');
      menuFilters.forEach(function(el) {
        el.addEventListener('click', function() {
          document.querySelector('.portfolio-isotope .portfolio-flters .filter-active').classList.remove('filter-active');
          this.classList.add('filter-active');
          
          // Add bounce animation on filter click
          this.style.transform = 'scale(0.95)';
          setTimeout(() => {
            this.style.transform = 'scale(1)';
          }, 200);
          
          portfolioIsotope.arrange({
            filter: this.getAttribute('data-filter')
          });
          
          if (typeof aos_init === 'function') {
            aos_init();
          }
        }, false);
      });
    });
  }

  /**
   * Enhanced Swiper Slider with parallax effect
   */
  const slides1 = new Swiper('.slides-1', {
    speed: 800,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    },
    effect: 'slide',
    slidesPerView: 1,
    parallax: true,
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true,
      dynamicBullets: true
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    on: {
      init: function() {
        // Add animation to active slide
        this.slides.forEach(slide => {
          slide.style.transition = 'transform 0.3s ease';
        });
      }
    }
  });

  /**
   * Enhanced Testimonials Swiper
   */
  const slides2 = new Swiper('.slides-2', {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 6000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    },
    slidesPerView: 'auto',
    spaceBetween: 30,
    centeredSlides: false,
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true,
      dynamicBullets: true
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 20
      },
      768: {
        slidesPerView: 1,
        spaceBetween: 25
      },
      1024: {
        slidesPerView: 2,
        spaceBetween: 30
      },
      1200: {
        slidesPerView: 2,
        spaceBetween: 30
      }
    },
    on: {
      slideChangeTransitionStart: function() {
        // Add subtle animation to testimonial cards on slide change
        const activeSlide = this.slides[this.activeIndex];
        if (activeSlide) {
          activeSlide.style.transform = 'scale(1.02)';
          setTimeout(() => {
            activeSlide.style.transform = 'scale(1)';
          }, 300);
        }
      }
    }
  });

  /**
   * Hero Carousel with enhanced animations
   */
  const heroCarousel = document.querySelector('#hero-carousel');
  if (heroCarousel) {
    const heroSwiper = new Swiper('#hero-carousel', {
      speed: 800,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false
      },
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },
      pagination: {
        el: '.carousel-indicators',
        clickable: true,
        renderBullet: function(index, className) {
          return '<span class="' + className + '"></span>';
        }
      },
      navigation: {
        nextEl: '.carousel-control-next',
        prevEl: '.carousel-control-prev',
      },
      on: {
        slideChangeTransitionStart: function() {
          // Animate hero text on slide change
          const heroTitle = document.querySelector('.hero .info h2');
          const heroText = document.querySelector('.hero .info p');
          const heroBtn = document.querySelector('.hero .btn-get-started');
          
          if (heroTitle) {
            heroTitle.style.animation = 'none';
            heroTitle.offsetHeight;
            heroTitle.style.animation = 'fadeInUp 0.6s ease';
          }
          if (heroText) {
            heroText.style.animation = 'none';
            heroText.offsetHeight;
            heroText.style.animation = 'fadeInUp 0.6s ease 0.1s forwards';
          }
          if (heroBtn) {
            heroBtn.style.animation = 'none';
            heroBtn.offsetHeight;
            heroBtn.style.animation = 'fadeInUp 0.6s ease 0.2s forwards';
          }
        }
      }
    });
  }

  /**
   * Add hover parallax effect to service cards
   */
  const serviceCards = document.querySelectorAll('.service-item, .card-item');
  serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xPercent = (x / rect.width - 0.5) * 10;
      const yPercent = (y / rect.height - 0.5) * 10;
      
      card.style.transform = `perspective(1000px) rotateY(${xPercent}deg) rotateX(${yPercent}deg) translateY(-8px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0)';
      setTimeout(() => {
        card.style.transition = 'transform 0.3s ease';
      }, 100);
    });
    
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'none';
    });
  });

  /**
   * Scroll reveal animations for sections
   */
  const revealSections = () => {
    const sections = document.querySelectorAll('section, .section-header');
    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      if (sectionTop < windowHeight - 100) {
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
      }
    });
  };
  
  // Animate stats on scroll
  const animateStats = () => {
    const stats = document.querySelectorAll('.stats-item');
    stats.forEach(stat => {
      const statTop = stat.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      if (statTop < windowHeight - 50 && !stat.classList.contains('animated')) {
        stat.classList.add('animated');
        stat.style.transform = 'scale(1)';
        stat.style.opacity = '1';
      }
    });
  };
  
  window.addEventListener('scroll', () => {
    revealSections();
    animateStats();
  });
  
  // Initialize sections with initial state
  document.querySelectorAll('section').forEach(section => {
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
  });
  
  document.querySelectorAll('.stats-item').forEach(stat => {
    stat.style.transition = 'all 0.4s ease';
    stat.style.transform = 'scale(0.95)';
    stat.style.opacity = '0';
  });
  
  // Trigger initial reveal
  setTimeout(() => {
    revealSections();
    animateStats();
  }, 500);

  /**
   * Smooth scrolling for anchor links with offset
   */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          const headerOffset = 100;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  /**
   * Add typing effect to hero text (if element exists)
   */
  const heroHeading = document.querySelector('.hero .info h2 span');
  if (heroHeading && !heroHeading.hasAttribute('data-typed')) {
    heroHeading.setAttribute('data-typed', 'true');
    const originalText = heroHeading.innerText;
    heroHeading.innerText = '';
    let i = 0;
    const typeWriter = () => {
      if (i < originalText.length) {
        heroHeading.innerText += originalText.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      }
    };
    setTimeout(typeWriter, 500);
  }

  /**
   * Add float animation to logos and icons
   */
  const animatedIcons = document.querySelectorAll('.services .icon i, .alt-services .icon-box i');
  animatedIcons.forEach(icon => {
    icon.style.animation = 'floatIcon 3s ease-in-out infinite';
  });
  
  // Add float animation keyframes dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatIcon {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-8px);
      }
    }
    
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  document.head.appendChild(style);

  /**
   * Lazy loading images with intersection observer
   */
  const lazyImages = document.querySelectorAll('img[data-src]');
  if (lazyImages.length > 0) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.getAttribute('data-src');
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });
    lazyImages.forEach(img => imageObserver.observe(img));
  }

  /**
   * Add cursor glow effect on interactive elements
   */
  if (window.innerWidth > 768) {
    document.querySelectorAll('a, button, .service-item, .card-item, .portfolio-content').forEach(el => {
      el.addEventListener('mouseenter', (e) => {
        const cursorGlow = document.createElement('div');
        cursorGlow.classList.add('cursor-glow');
        cursorGlow.style.position = 'fixed';
        cursorGlow.style.width = '30px';
        cursorGlow.style.height = '30px';
        cursorGlow.style.borderRadius = '50%';
        cursorGlow.style.background = 'radial-gradient(circle, rgba(243,156,18,0.4), transparent)';
        cursorGlow.style.pointerEvents = 'none';
        cursorGlow.style.zIndex = '9999';
        cursorGlow.style.transition = 'transform 0.1s ease';
        document.body.appendChild(cursorGlow);
        
        const moveGlow = (event) => {
          cursorGlow.style.transform = `translate(${event.clientX - 15}px, ${event.clientY - 15}px)`;
        };
        
        document.addEventListener('mousemove', moveGlow);
        
        el.addEventListener('mouseleave', () => {
          cursorGlow.remove();
          document.removeEventListener('mousemove', moveGlow);
        }, { once: true });
      });
    });
  }

  /**
   * AOS initialization with enhanced settings
   */
  function aos_init() {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: false,
      mirror: true,
      offset: 50,
      delay: 0,
      disable: 'mobile'
    });
  }
  
  window.addEventListener('load', () => {
    aos_init();
    
    // Add loaded class to body
    document.body.classList.add('loaded');
    
    // Trigger resize event for AOS
    window.dispatchEvent(new Event('resize'));
  });
  
  /**
   * Form submission handling with animation
   */
  const getQuoteForms = document.querySelectorAll('.php-email-form');
  getQuoteForms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      
      submitBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Sending...';
      submitBtn.disabled = true;
      
      // Simulate form submission (replace with actual AJAX)
      setTimeout(() => {
        submitBtn.innerHTML = '<i class="bi bi-check-circle"></i> Sent!';
        submitBtn.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
        
        setTimeout(() => {
          submitBtn.innerHTML = originalBtnText;
          submitBtn.disabled = false;
          submitBtn.style.background = '';
          
          // Show success message
          const successMsg = this.querySelector('.sent-message');
          if (successMsg) {
            successMsg.style.display = 'block';
            setTimeout(() => {
              successMsg.style.display = 'none';
            }, 5000);
          }
          
          this.reset();
        }, 2000);
      }, 1500);
    });
  });

  /**
   * Dynamic year update in footer
   */
  const copyrightSpan = document.querySelector('.copyright span');
  if (copyrightSpan) {
    const currentYear = new Date().getFullYear();
    const originalText = copyrightSpan.innerHTML;
    copyrightSpan.innerHTML = originalText + ' ' + currentYear;
  }
});