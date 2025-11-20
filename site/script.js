const menu_btn = document.querySelector('.menu');
const menu = document.querySelector('.nav_links');
if (menu_btn && menu) {
    menu_btn.addEventListener('click', () => {
        menu_btn.classList.toggle('active');
        menu.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
}

// Typing-like animation for the hero h1 (existing behaviour)
document.addEventListener('DOMContentLoaded', function() {
    const h1 = document.querySelector('.hero_text h1');
    if (!h1) return;

    const text = h1.textContent.trim();
    // Clear current text
    h1.textContent = '';

    // Create spans for each character (preserve spaces with &nbsp;)
    const letters = Array.from(text);
    letters.forEach((ch, i) => {
        const span = document.createElement('span');
        span.className = 'char';
        if (ch === ' ') {
            span.innerHTML = '&nbsp;';
            span.classList.add('space');
        } else {
            span.textContent = ch;
        }
        span.style.transitionDelay = (i * 45) + 'ms';
        h1.appendChild(span);
    });

    requestAnimationFrame(() => {
        const chars = h1.querySelectorAll('.char');
        chars.forEach((s) => s.classList.add('visible'));
    });
});

// Carousel logic
document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.carousel__track');
    const slides = Array.from(document.querySelectorAll('.carousel__slide'));
    const prevButton = document.querySelector('.carousel__nav.prev');
    const nextButton = document.querySelector('.carousel__nav.next');
    const dotsNav = document.querySelector('.carousel__dots');

    if (!track || slides.length === 0) return;

    // populate random prices (skip elements marked with .no-price)
    document.querySelectorAll('.card__price').forEach(p => {
        if (p.classList.contains('no-price')) {
            p.textContent = '';
            return;
        }
        const price = Math.floor(50 + Math.random() * 200); // 50 - 249
        p.textContent = price + ' €';
    });

    // create dots
    slides.forEach((_, i) => {
        const btn = document.createElement('button');
        if (i === 0) btn.classList.add('active');
        dotsNav.appendChild(btn);
        btn.addEventListener('click', () => moveToSlide(i));
    });

    let slideSize = slides[0].getBoundingClientRect().width;
    let currentIndex = 0;

    const setSlidePositions = () => {
        const isVertical = window.matchMedia('(max-width: 480px)').matches;
        const gapPx = parseFloat(getComputedStyle(track).gap) || 0;
        const container = document.querySelector('.carousel__track-container');
        if (isVertical) {
            // vertical: position slides top-to-bottom and fix container height so only one is visible
            const slideHeight = slides[0].getBoundingClientRect().height;
            slideSize = slideHeight;
            slides.forEach((slide, index) => {
                slide.style.top = (slideHeight + gapPx) * index + 'px';
                slide.style.left = '0px';
            });
            if (container) container.style.height = slideHeight + 'px';
        } else {
            // horizontal: position slides left-to-right
            const slideWidth = slides[0].getBoundingClientRect().width;
            slideSize = slideWidth;
            slides.forEach((slide, index) => {
                slide.style.left = (slideWidth + gapPx) * index + 'px';
                slide.style.top = '0px';
            });
            if (container) container.style.height = 'auto';
        }
    };

    // initial position
    setSlidePositions();
    window.addEventListener('resize', () => {
        setSlidePositions();
        // ensure the track shows the current slide after resize
        moveToSlide(currentIndex);
    });

    function updateDots() {
        const dots = Array.from(dotsNav.children);
        dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
    }

    function moveToSlide(index) {
        const isVertical = window.matchMedia('(max-width: 480px)').matches;
        // Use offsetTop/offsetLeft to account for computed positions
        const target = slides[index];
        if (!target) return;
        const moveAmount = isVertical ? target.offsetTop : target.offsetLeft;
        track.style.transform = isVertical ? 'translateY(-' + moveAmount + 'px)' : 'translateX(-' + moveAmount + 'px)';
        currentIndex = index;
        updateDots();
    }

    if (prevButton) prevButton.addEventListener('click', () => {
        const nextIndex = (currentIndex - 1 + slides.length) % slides.length;
        moveToSlide(nextIndex);
    });

    if (nextButton) nextButton.addEventListener('click', () => {
        const nextIndex = (currentIndex + 1) % slides.length;
        moveToSlide(nextIndex);
    });

    // autoplay
    let autoplay = setInterval(() => {
        const nextIndex = (currentIndex + 1) % slides.length;
        moveToSlide(nextIndex);
    }, 3500);

    // pause on hover
    const carouselEl = document.querySelector('.carousel');
    if (carouselEl) {
        carouselEl.addEventListener('mouseenter', () => clearInterval(autoplay));
        carouselEl.addEventListener('mouseleave', () => {
            autoplay = setInterval(() => {
                const nextIndex = (currentIndex + 1) % slides.length;
                moveToSlide(nextIndex);
            }, 3500);
        });
    }
});