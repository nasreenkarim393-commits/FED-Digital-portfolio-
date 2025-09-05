document.addEventListener('DOMContentLoaded', () => {

    // Smooth scrolling for navigation links (optional, but good for user experience)

    const viewWorkButton = document.querySelector('.button');

    if (viewWorkButton) {

        viewWorkButton.addEventListener('click', (event) => {

            event.preventDefault();

            const targetId = viewWorkButton.getAttribute('href');

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                targetElement.scrollIntoView({ behavior: 'smooth' });

            }

        });

    }

    // Basic form validation and submission handling

    const contactForm = document.getElementById('contact-form');

    if (contactForm) {

        contactForm.addEventListener('submit', (event) => {

            event.preventDefault(); // Prevent the default form submission

            const name = document.getElementById('name').value.trim();

            const email = document.getElementById('email').value.trim();

            const message = document.getElementById('message').value.trim();

            if (name === '' || email === '' || message === '') {

                alert('Please fill out all fields.');

            } else if (!validateEmail(email)) {

                alert('Please enter a valid email address.');

            } else {

                alert('Form submitted successfully!');

                // Here, you would typically send the form data to a server using fetch()

                // For this project, an alert is sufficient to show it's working.

                contactForm.reset();

            }

        });

    }

});

// Helper function for email validation

function validateEmail(email) {

    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return re.test(String(email).toLowerCase());

}