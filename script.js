document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle (Basic Interaction)
    const logo = document.querySelector('.logo');
    logo.addEventListener('click', () => {
        alert("Welcome to Gardens! Explore our eco-friendly boxes.");
    });

    // 2. Contact Form Validation & Success Message
    const contactForm = document.querySelector('form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevents the page from refreshing
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;

            // Simple validation check
            if (name && email) {
                // Replace the form with a Success Message
                contactForm.innerHTML = `
                    <div style="text-align: center; padding: 20px; border: 2px solid #2d5a27; border-radius: 8px; background: #e8f5e9;">
                        <h3 style="color: #2d5a27;">Thank you, ${name}!</h3>
                        <p>Your message has been sent successfully. Our gardening team will contact you at <strong>${email}</strong> soon.</p>
                        <button onclick="location.reload()" class="btn">Send another message</button>
                    </div>
                `;
            }
        });
    }

    // 3. Interactive Card Hover Effect (Technical Skill)
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
            card.style.transition = '0.3s ease';
            card.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        });
    });
});