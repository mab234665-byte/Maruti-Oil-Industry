document.addEventListener('DOMContentLoaded', function () {
    
    // 1. Dynamic Year Update
    const yearSpan = document.getElementById('year');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();

    // 2. Mobile Menu Toggle
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('show');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('show');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 3. Contact Form - WhatsApp Logic (No Node.js/Fetch)
    const whatsappBtn = document.getElementById('whatsappBtn');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function (e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
	     const address = document.getElementById('address').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !phone || !address || !message) {
                alert('Please fill all details.');
                return;
            }

            // Create WhatsApp URL
            const text = `Hello Maruti Oil industry...,%0AName: ${name}%0APhone: ${phone}%0Aaddress: ${address}%0AMessage: ${message}`;
            const whatsappUrl = `https://wa.me/919824828114?text=${text}`;

            // Open WhatsApp
            window.open(whatsappUrl, '_blank');
            
            // Optional: Reset form
            document.getElementById('contactForm').reset();
        });
    }

    // 4. Gallery Modal Logic
    const modal = document.getElementById("myModal");
    if (modal) {
        const modalImg = document.getElementById("img01");
        const images = document.querySelectorAll(".gallery-card img");
        const closeBtn = document.querySelector(".close");
        const prevBtn = document.querySelector(".prev");
        const nextBtn = document.querySelector(".next");
        
        let currentIndex = 0;

        // Open Modal
        images.forEach((img, index) => {
            img.onclick = function () {
                modal.style.display = "flex";
                modalImg.src = this.src;
                currentIndex = index;
            }
        });

        // Change Image Function
        window.changeImage = function(n) {
            currentIndex += n;
            if (currentIndex >= images.length) currentIndex = 0;
            if (currentIndex < 0) currentIndex = images.length - 1;
            modalImg.src = images[currentIndex].src;
        }

        // Close Modal
        closeBtn.onclick = () => modal.style.display = "none";
        modal.onclick = (e) => {
            if (e.target === modal) modal.style.display = "none";
        }

        // Keyboard Navigation
        document.addEventListener('keydown', function (e) {
            if (modal.style.display === "flex") {
                if (e.key === "ArrowLeft") changeImage(-1);
                if (e.key === "ArrowRight") changeImage(1);
                if (e.key === "Escape") modal.style.display = "none";
            }
        });
    }
});