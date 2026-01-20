
// ============================================
// كود JavaScript كامل لموقع روزيل للتغليف
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // === 1. فلترة معرض التصاميم ===
    const filterButtons = document.querySelectorAll('.filter-btn');
    const designCards = document.querySelectorAll('.design-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            designCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';

                setTimeout(() => {
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }

                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                }, 300);
            });
        });
    });

    // === 2. تكبير الصور ===
    const zoomButtons = document.querySelectorAll('.zoom-btn');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalClose = document.querySelector('.modal-close');

    zoomButtons.forEach(button => {
        button.addEventListener('click', function() {
            const imageContainer = this.closest('.image-container');
            const image = imageContainer.querySelector('.design-img');
            const designItem = imageContainer.closest('.design-item');
            const title = designItem.querySelector('h4').textContent;
            const cardTitle = designItem.closest('.design-card').querySelector('h3').textContent;

            modalImage.src = image.src;
            modalImage.alt = image.alt;
            modalTitle.textContent = `${cardTitle} - ${title}`;

            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'flex') closeModal();
    });

    // === 3. شريط تمرير الموك أب ===
    const carouselTrack = document.querySelector('.carousel-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dotsContainer = document.querySelector('.carousel-dots');

    const mockupImages = [
        {src: 'assets/mockups/drink.jpg', alt: 'موك أب عصير كركديه'},
        {src: 'assets/mockups/mango.jpg', alt: 'موك أب عصير مانجو'},
        {src: 'assets/mockups/tot.jpg', alt: 'موك أب عصير توت'},
        {src: 'assets/mockups/jam.jpg', alt: 'موك أب مربى كركديه'},
        {src: 'assets/mockups/pag.jpg', alt: 'موك أب الكيس الكرتوني'},
        {src: 'assets/mockups/h.jpg', alt: 'موك أب الحامل'}
    ];

    mockupImages.forEach((image, index) => {
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';
        slide.dataset.index = index;

        const img = document.createElement('img');
        img.src = image.src;
        img.alt = image.alt;
        img.loading = 'lazy';

        slide.addEventListener('click', function() {
            modalImage.src = image.src;
            modalImage.alt = image.alt;
            modalTitle.textContent = image.alt;
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });

        slide.appendChild(img);
        carouselTrack.appendChild(slide);

        const dot = document.createElement('div');
        dot.className = 'carousel-dot';
        if (index === 0) dot.classList.add('active');
        dot.dataset.index = index;

        dot.addEventListener('click', function() { goToSlide(index); });
        dotsContainer.appendChild(dot);
    });

    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    let currentSlide = 0;
    let slideInterval;

    function goToSlide(n) {
        currentSlide = (n + slides.length) % slides.length;
        carouselTrack.style.transition = 'transform 0.5s ease';
        carouselTrack.style.transform = `translateX(-${currentSlide * 320}px)`;

        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });

        resetAutoSlide();
    }

    prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

    function startAutoSlide() {
        slideInterval = setInterval(() => goToSlide(currentSlide + 1), 4000);
    }

    function resetAutoSlide() {
        clearInterval(slideInterval);
        startAutoSlide();
    }

    startAutoSlide();
    carouselTrack.addEventListener('mouseenter', () => clearInterval(slideInterval));
    carouselTrack.addEventListener('mouseleave', startAutoSlide);

    // === 4. تحميل الملفات ===
    const downloadBtn = document.querySelector('.download-main-btn');
    const navDownloadBtn = document.querySelector('.download-btn');

    function downloadFiles() {
        const zipFile = './dwnloads/مشروع روزيل تغليف _ محمد عدنان .zip';
        const link = document.createElement('a');
        link.href = zipFile;
        link.download = 'روزيل_ملفات_التغليف_النهائية.zip';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showNotification('سيبدأ تحميل الملفات المضغوطة. شكراً لكم!', 'success');
    }

    downloadBtn.addEventListener('click', downloadFiles);
    navDownloadBtn.addEventListener('click', downloadFiles);

    // === 5. إشعارات ===
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;

        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 20px;
            right: 20px;
            padding: 15px;
            background: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white;
            border-radius: 5px;
            text-align: center;
            z-index: 3000;
            animation: slideIn 0.3s ease;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => document.body.removeChild(notification), 300);
        }, 3000);
    }

    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn { from { transform: translateY(-100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes slideOut { from { transform: translateY(0); opacity: 1; } to { transform: translateY(-100%); opacity: 0; } }
    `;
    document.head.appendChild(style);

    // === 6. تأثيرات التمرير ===
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        const scrollTop = window.scrollY;

        if (scrollTop > 100) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.backgroundColor = 'var(--light-color)';
            navbar.style.backdropFilter = 'none';
            navbar.style.boxShadow = 'none';
        }

        const animateElements = document.querySelectorAll('.about-card, .design-card, .comparison-item');
        animateElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });

        updateActiveNav();
    });

    // === 7. تحديث القائمة النشطة ===
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-menu a');
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
        });
    }

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            document.querySelectorAll('.nav-menu a').forEach(item => item.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // === 8. إعداد العناصر المتحركة ===
    document.querySelectorAll('.about-card, .design-card, .comparison-item').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    setTimeout(() => window.dispatchEvent(new Event('scroll')), 100);

    // === 9. التواصل معنا ===
    const contactLink = document.getElementById('contactLink');
    contactLink.addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('للاتصال بفريق روزيل: الهاتف: +967 779 600 225 | البريد: eng600mohamed@rozelle.com', 'success');
    });

    // === 10. تأثيرات الصور العائمة ===
    const floatingImages = document.querySelectorAll('.floating-img');
    function animateFloatingImages() {
        floatingImages.forEach((img, index) => {
            const time = Date.now() * 0.001;
            const y = Math.sin(time + index) * 10;
            img.style.transform = `translateY(${y}px)`;
        });
        requestAnimationFrame(animateFloatingImages);
    }
    animateFloatingImages();

    // === 11. تحميل الصور بذكاء ===
    function lazyLoadImages() {
        const images = document.querySelectorAll('img[loading="lazy"]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        images.forEach(img => imageObserver.observe(img));
    }
    lazyLoadImages();

    // === 12. المقارنة التفاعلية ===
    const comparisonArrows = document.querySelector('.comparison-arrow');
    comparisonArrows.addEventListener('click', function() {
        const oldDesign = document.querySelector('.old-design');
        const newDesign = document.querySelector('.new-design');

        oldDesign.style.transform = 'scale(0.9)';
        newDesign.style.transform = 'scale(0.9)';

        setTimeout(() => {
            oldDesign.style.transform = 'scale(1)';
            newDesign.style.transform = 'scale(1)';
        }, 300);

        showNotification('يمكنك استبدال صور التغليف القديم والجديد هنا', 'success');
    });

    // === 13. تأثيرات الأزرار ===
    document.querySelectorAll('.btn, .download-btn, .carousel-btn').forEach(button => {
        button.addEventListener('mouseenter', function() { this.style.transform = 'translateY(-2px)'; });
        button.addEventListener('mouseleave', function() { this.style.transform = 'translateY(0)'; });
    });

    // === 14. معالجة أخطاء الصور ===
    window.addEventListener('load', function() {
        document.querySelectorAll('img').forEach(img => {
            img.onerror = function() {
                const placeholderColors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'];
                const randomColor = placeholderColors[Math.floor(Math.random() * placeholderColors.length)];

                const canvas = document.createElement('canvas');
                canvas.width = 400;
                canvas.height = 300;
                const ctx = canvas.getContext('2d');

                ctx.fillStyle = randomColor + '20';
                ctx.fillRect(0, 0, 400, 300);

                ctx.fillStyle = randomColor;
                ctx.beginPath();
                ctx.arc(200, 150, 80, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = '#FFFFFF';
                ctx.font = '20px Cairo';
                ctx.textAlign = 'center';
                ctx.fillText('صورة', 200, 145);
                ctx.font = '16px Cairo';
                ctx.fillText(img.alt || 'تصميم', 200, 170);

                this.src = canvas.toDataURL();
                this.style.border = `2px dashed ${randomColor}`;
            };
        });
    });
});

// === دالة مساعدة لتحميل JSON ===
async function loadData(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error loading data:', error);
        return null;
    }
}

// === دالة عرض الوقت الحقيقي ===
function updateDateTime() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };

    const dateTimeString = now.toLocaleDateString('ar-SA', options);
    const dateElement = document.createElement('div');
    dateElement.className = 'current-date';
    dateElement.textContent = `آخر تحديث: ${dateTimeString}`;
    dateElement.style.cssText = `
        text-align: center;
        margin-top: 20px;
        color: var(--gray-color);
        font-size: 0.9rem;
    `;

    const footerBottom = document.querySelector('.footer-bottom');
    if (footerBottom && !document.querySelector('.current-date')) {
        footerBottom.appendChild(dateElement);
    }
}

// تحديث التاريخ والوقت
setInterval(updateDateTime, 60000);
updateDateTime();

