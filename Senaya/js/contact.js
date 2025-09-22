// Contact form functionality

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const confirmation = document.getElementById('confirmation');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        if (!validateForm(form)) {
            alert('Please fill in all required fields.');
            return;
        }

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Save to localStorage
        const feedback = {
            name,
            email,
            message,
            date: new Date().toISOString()
        };

        const existingFeedback = getFromLocalStorage('feedback') || [];
        existingFeedback.push(feedback);
        saveToLocalStorage('feedback', existingFeedback);

        // Show confirmation
        confirmation.innerHTML = '<p>Thank you for your feedback! We will get back to you soon.</p>';
        confirmation.style.display = 'block';

        // Reset form
        form.reset();

        // Hide confirmation after 5 seconds
        setTimeout(() => {
            confirmation.style.display = 'none';
        }, 5000);
    });

    // FAQ Accordion functionality
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const isOpen = content.style.display === 'block';

            // Close all accordions
            document.querySelectorAll('.accordion-content').forEach(content => {
                content.style.display = 'none';
            });

            // Open clicked accordion if it was closed
            if (!isOpen) {
                content.style.display = 'block';
            }
        });
    });
});