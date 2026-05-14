document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('main-header');
    const mainImg = document.getElementById('main-carousel-img');
    const zoomContainer = document.getElementById('zoom-container');
    const zoomLens = document.getElementById('zoom-lens');
    const zoomResult = document.getElementById('zoom-result');

    // Sticky Header Logic
    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 150) {
            header.classList.add('sticky');
            if (window.scrollY < lastScrollY) {
                // Scrolling up
                header.style.transform = 'translateY(0)';
            } else {
                // Scrolling down
                header.style.transform = 'translateY(-100%)';
            }
        } else {
            header.classList.remove('sticky');
            header.style.transform = 'translateY(0)';
        }
        lastScrollY = window.scrollY;
    });

    // Carousel Navigation Logic
    const thumbnails = document.querySelectorAll('.thumbnail');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    let currentIndex = 0;

    const imageSources = Array.from(thumbnails).map(t => t.querySelector('img').src);

    function updateCarousel(index) {
        if (index < 0) index = imageSources.length - 1;
        if (index >= imageSources.length) index = 0;
        currentIndex = index;

        mainImg.src = imageSources[currentIndex];
        
        // Update thumbnail active state
        thumbnails.forEach((t, i) => {
            if (i === currentIndex) t.classList.add('active');
            else t.classList.remove('active');
        });

        // Reset zoom for new image
        mainImg.onload = () => initZoom();
        if (mainImg.complete) initZoom();
    }

    thumbnails.forEach((thumbWrapper, index) => {
        thumbWrapper.addEventListener('click', () => {
            updateCarousel(index);
        });
    });

    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        updateCarousel(currentIndex - 1);
    });

    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        updateCarousel(currentIndex + 1);
    });

    // Zoom Functionality
    let cx, cy;
    function getCursorPos(e) {
        const a = mainImg.getBoundingClientRect();
        return {
            x: (e.clientX || (e.touches && e.touches[0].clientX)) - a.left,
            y: (e.clientY || (e.touches && e.touches[0].clientY)) - a.top
        };
    }

    function initZoom() {
        const img = mainImg;
        const result = zoomResult;
        const lens = zoomLens;

        if (!img.offsetWidth || !lens.offsetWidth) return;

        cx = result.offsetWidth / lens.offsetWidth;
        cy = result.offsetHeight / lens.offsetHeight;

        result.style.backgroundImage = `url('${img.src}')`;
        result.style.backgroundSize = (img.offsetWidth * cx) + "px " + (img.offsetHeight * cy) + "px";
    }

    function moveLens(e) {
        e.preventDefault();
        const img = mainImg;
        const lens = zoomLens;
        const result = zoomResult;

        const pos = getCursorPos(e);
        let x = pos.x - (lens.offsetWidth / 2);
        let y = pos.y - (lens.offsetHeight / 2);

        if (x > img.offsetWidth - lens.offsetWidth) { x = img.offsetWidth - lens.offsetWidth; }
        if (x < 0) { x = 0; }
        if (y > img.offsetHeight - lens.offsetHeight) { y = img.offsetHeight - lens.offsetHeight; }
        if (y < 0) { y = 0; }

        lens.style.left = x + "px";
        lens.style.top = y + "px";
        result.style.backgroundPosition = "-" + (x * cx) + "px -" + (y * cy) + "px";
    }

    // Initialize Event Listeners ONCE
    zoomContainer.addEventListener('mousemove', moveLens);
    zoomLens.addEventListener('mousemove', moveLens);
    
    zoomContainer.addEventListener('mouseenter', () => {
        zoomLens.style.display = 'block';
        zoomResult.style.display = 'block';
        initZoom();
    });
    
    zoomContainer.addEventListener('mouseleave', () => {
        zoomLens.style.display = 'none';
        zoomResult.style.display = 'none';
    });

    // FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(i => i.classList.remove('active'));
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Manufacturing Process Tabs Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = {
        'raw-material': {
            title: 'High-Grade Raw Material Selection',
            text: 'We use premium PE100 and PE80 grade granules with optimal molecular weight distribution for maximum durability and environmental stress crack resistance.',
            features: ['Virgin PE100 material', 'Optimal molecular weight distribution'],
            img: 'images/manufacturing.png'
        },
        'extrusion': {
            title: 'Precision Extrusion Process',
            text: 'Our high-tech extruders ensure consistent wall thickness and material homogeneity through advanced thermal controls and automated monitoring.',
            features: ['Automated temperature control', 'High-torque screw technology'],
            img: 'images/manufacturing.png'
        },
        'cooling': {
            title: 'Controlled Cooling System',
            text: 'Industrial water cooling tanks ensure the pipe is cooled uniformly to maintain its structural integrity and prevent internal stresses.',
            features: ['Multi-stage spray cooling', 'Precise temperature regulation'],
            img: 'images/cooling.png'
        },
        'sizing': {
            title: 'Vacuum Sizing Technology',
            text: 'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.',
            features: ['High-precision vacuum control', 'Uniform diameter sizing'],
            img: 'images/sizing.png'
        },
        'quality-control': {
            title: 'Rigorous Quality Testing',
            text: 'Each batch undergoes strict testing for pressure resistance, impact strength, and dimensional accuracy to ensure compliance with global standards.',
            features: ['Hydraulic pressure testing', 'Ultrasonic thickness gauging'],
            img: 'images/quality.png'
        }
    };

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            const data = tabContents[tabId];
            if (!data) return;

            // Update Active State
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update Content
            const content = document.getElementById('raw-material'); // Using the same container
            content.querySelector('h3').textContent = data.title;
            content.querySelector('p').textContent = data.text;
            content.querySelector('img').src = data.img;
            
            const featureList = content.querySelector('.tab-features');
            featureList.innerHTML = data.features.map(f => `
                <li>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style="color: var(--primary-blue)"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    ${f}
                </li>
            `).join('');
        });
    });
});
