// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    // Remove loader
    setTimeout(() => {
        const loader = document.querySelector('.loader');
        if (loader) {
            loader.classList.add('hidden');
        }
    }, 1000);

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Parallax effect for 3D elements
    const spheres = document.querySelectorAll('.sphere');
    const phoneMockup = document.querySelector('.phone-mockup');
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;
        
        spheres.forEach(sphere => {
            const speed = parseFloat(sphere.getAttribute('data-speed'));
            const x = mouseX * speed * 50;
            const y = mouseY * speed * 50;
            sphere.style.transform = `translate(${x}px, ${y}px)`;
        });
        
        if (phoneMockup) {
            const x = mouseX * 20;
            const y = mouseY * 20;
            phoneMockup.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotateY(-15deg) rotateX(10deg)`;
        }
    });

    // Dots indicator functionality
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            dots.forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
            
            // You can add slide functionality here
            console.log(`Slide ${index + 1}`);
        });
    });

    // Smooth scroll to section
    window.scrollToSection = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // Shop now button
    window.shopNow = () => {
        const productsSection = document.getElementById('products');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
            
            // Add a little animation to the products section
            productsSection.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                productsSection.style.animation = '';
            }, 500);
        }
    };

    // Add to cart functionality
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const originalText = this.textContent;
            this.textContent = 'Added!';
            this.style.background = '#27ae60';
            
            // Create notification
            showNotification('Product added to cart!', 'success');
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.background = '';
            }, 2000);
        });
    });

    // Product card click
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', function() {
            const productName = this.querySelector('h3').textContent;
            showNotification(`Viewing ${productName}`, 'info');
        });
    });

    // Sphere click effects
    document.querySelectorAll('.sphere').forEach(sphere => {
        sphere.addEventListener('click', function() {
            const icon = this.querySelector('i').className;
            showNotification('Explore our deals!', 'info');
            
            // Add rotation animation
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = '';
            }, 10);
        });
    });

    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#27ae60' : '#e67e22'};
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            font-weight: 600;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Add CSS animations for notifications
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards and product cards
    document.querySelectorAll('.feature-card, .product-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });

    // Search functionality
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            if (searchTerm.length > 2) {
                // You can implement actual search here
                console.log('Searching for:', searchTerm);
            }
        });
        
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const searchTerm = e.target.value;
                if (searchTerm.trim()) {
                    showNotification(`Searching for: ${searchTerm}`, 'info');
                }
            }
        });
    }

    // Newsletter subscription
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input').value;
            if (email) {
                showNotification('Thank you for subscribing!', 'success');
                newsletterForm.querySelector('input').value = '';
            }
        });
    }

    // Auto-rotate dots indicator
    let currentDot = 0;
    const totalDots = dots.length;
    
    setInterval(() => {
        dots[currentDot].classList.remove('active');
        currentDot = (currentDot + 1) % totalDots;
        dots[currentDot].classList.add('active');
    }, 5000);

    // Add hover sound effect (optional)
    document.querySelectorAll('.btn, .add-to-cart, .social-link').forEach(el => {
        el.addEventListener('mouseenter', () => {
            // You can add sound effects here
            el.style.transform = el.style.transform || '';
        });
    });

    // Performance optimization: Pause animations when tab is not visible
    document.addEventListener('visibilitychange', () => {
        const animatedElements = document.querySelectorAll('.sphere, .phone-mockup');
        if (document.hidden) {
            animatedElements.forEach(el => {
                el.style.animationPlayState = 'paused';
            });
        } else {
            animatedElements.forEach(el => {
                el.style.animationPlayState = 'running';
            });
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        // ESC to close mobile menu
        if (e.key === 'Escape') {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
        
        // Arrow keys for dots navigation
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            dots[currentDot].classList.remove('active');
            if (e.key === 'ArrowLeft') {
                currentDot = (currentDot - 1 + totalDots) % totalDots;
            } else {
                currentDot = (currentDot + 1) % totalDots;
            }
            dots[currentDot].classList.add('active');
        }
    });

    console.log('🛍️ ShopHub Website Loaded Successfully!');
});

// Add loading state to buttons
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function(e) {
        if (!this.classList.contains('add-to-cart')) {
            this.style.pointerEvents = 'none';
            setTimeout(() => {
                this.style.pointerEvents = 'all';
            }, 1000);
        }
    });
});

// Track scroll depth for analytics (optional)
let maxScroll = 0;
window.addEventListener('scroll', () => {
    const scrollPercent = Math.round((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100);
    if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent;
        console.log(`Scroll depth: ${maxScroll}%`);
    }
});