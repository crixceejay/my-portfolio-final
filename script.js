document.addEventListener('DOMContentLoaded', function() {
    // Dark Mode Toggle
    const themeToggle = document.querySelector('.theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    themeToggle.addEventListener('click', function() {
        let theme = document.documentElement.getAttribute('data-theme');
        let newTheme = theme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Carousel Functionality
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    const dotsContainer = document.querySelector('.carousel-dots');
    let currentSlide = 0;
    let autoPlayInterval;

    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('carousel-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.carousel-dot');

    function showSlide(n, direction = 'next') {
        const prevSlide = currentSlide;
        currentSlide = (n + slides.length) % slides.length;
        
        // Remove all classes from all slides
        slides.forEach(slide => {
            slide.classList.remove('active', 'prev', 'next');
        });
        
        // Set the direction for the previous slide
        if (direction === 'next') {
            slides[prevSlide].classList.add('prev');
        } else {
            slides[prevSlide].classList.add('next');
        }
        
        // Set the new active slide
        slides[currentSlide].classList.add('active');
        
        // Update dots
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentSlide].classList.add('active');
        
        // Clean up classes after transition
        setTimeout(() => {
            slides.forEach(slide => {
                if (!slide.classList.contains('active')) {
                    slide.classList.remove('prev', 'next');
                }
            });
        }, 1200);
    }

    function nextSlide() {
        showSlide(currentSlide + 1, 'next');
    }

    function prevSlide() {
        showSlide(currentSlide - 1, 'prev');
    }

    function goToSlide(n) {
        const direction = n > currentSlide ? 'next' : 'prev';
        showSlide(n, direction);
        resetAutoPlay();
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        autoPlayInterval = setInterval(nextSlide, 5000);
    }

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoPlay();
    });

    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoPlay();
    });

    // Auto play carousel
    autoPlayInterval = setInterval(nextSlide, 5000);

    // Pause on hover
    const carouselBackground = document.querySelector('.carousel-background');
    if (carouselBackground) {
        carouselBackground.addEventListener('mouseenter', () => {
            clearInterval(autoPlayInterval);
        });
        carouselBackground.addEventListener('mouseleave', () => {
            autoPlayInterval = setInterval(nextSlide, 5000);
        });
    }

    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', function() {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Scroll to top button
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');

    if (scrollToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 100) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });

        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Form submission handler
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });

    // Projects scrolling functionality
    const projectsGrid = document.getElementById('projectsGrid');
    const projectsPrev = document.getElementById('projectsPrev');
    const projectsNext = document.getElementById('projectsNext');

    if (projectsGrid && projectsPrev && projectsNext) {
        const scrollAmount = 370; // Width of one project card + gap

        projectsPrev.addEventListener('click', function() {
            projectsGrid.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });

        projectsNext.addEventListener('click', function() {
            projectsGrid.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });

        // Update button states based on scroll position
        function updateScrollButtons() {
            const scrollLeft = projectsGrid.scrollLeft;
            const maxScroll = projectsGrid.scrollWidth - projectsGrid.clientWidth;

            projectsPrev.disabled = scrollLeft <= 0;
            projectsNext.disabled = scrollLeft >= maxScroll - 1;
        }

        projectsGrid.addEventListener('scroll', updateScrollButtons);
        window.addEventListener('resize', updateScrollButtons);
        updateScrollButtons(); // Initial state
    }

    // Certifications scrolling functionality
    const certificationsGrid = document.getElementById('certificationsGrid');
    const certificationsPrev = document.getElementById('certificationsPrev');
    const certificationsNext = document.getElementById('certificationsNext');

    if (certificationsGrid && certificationsPrev && certificationsNext) {
        const scrollAmount = 300; // Width of one certification card + gap

        certificationsPrev.addEventListener('click', function() {
            certificationsGrid.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });

        certificationsNext.addEventListener('click', function() {
            certificationsGrid.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });

        // Update button states based on scroll position
        function updateCertScrollButtons() {
            const scrollLeft = certificationsGrid.scrollLeft;
            const maxScroll = certificationsGrid.scrollWidth - certificationsGrid.clientWidth;

            certificationsPrev.disabled = scrollLeft <= 0;
            certificationsNext.disabled = scrollLeft >= maxScroll - 1;
        }

        certificationsGrid.addEventListener('scroll', updateCertScrollButtons);
        window.addEventListener('resize', updateCertScrollButtons);
        updateCertScrollButtons(); // Initial state
    }

    // Experience scrolling functionality
    const experienceTimeline = document.getElementById('experienceTimeline');
    const experienceUp = document.getElementById('experienceUp');
    const experienceDown = document.getElementById('experienceDown');

    if (experienceTimeline && experienceUp && experienceDown) {
        const scrollAmount = 200; // Scroll amount per click

        experienceUp.addEventListener('click', function() {
            experienceTimeline.scrollBy({
                top: -scrollAmount,
                behavior: 'smooth'
            });
        });

        experienceDown.addEventListener('click', function() {
            experienceTimeline.scrollBy({
                top: scrollAmount,
                behavior: 'smooth'
            });
        });

        // Update button states based on scroll position
        function updateExpScrollButtons() {
            const scrollTop = experienceTimeline.scrollTop;
            const maxScroll = experienceTimeline.scrollHeight - experienceTimeline.clientHeight;

            experienceUp.disabled = scrollTop <= 0;
            experienceDown.disabled = scrollTop >= maxScroll - 1;
        }

        experienceTimeline.addEventListener('scroll', updateExpScrollButtons);
        window.addEventListener('resize', updateExpScrollButtons);
        updateExpScrollButtons(); // Initial state
    }

    // Certificate Modal Functionality
    const modal = document.getElementById('certificateModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalClose = document.querySelector('.modal-close');
    const certLinks = document.querySelectorAll('.cert-link');

    // Open modal when certificate link is clicked
    certLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const imageSrc = this.getAttribute('data-cert-image');
            const title = this.getAttribute('data-cert-title');
            
            if (imageSrc && title) {
                modalImage.src = imageSrc;
                modalTitle.textContent = title;
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            }
        });
    });

    // Close modal when X is clicked
    modalClose.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
    });

    // Close modal when clicking outside the modal content
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scrolling
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scrolling
        }
    });
});