function sendMail(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const yourEmail = "yourmail@gmail.com"; // replace with your real email

    // Email validation regex
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validate email format
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Prevent sending from your own email
    if (email.toLowerCase() === yourEmail.toLowerCase()) {
        alert("Please use a different email address.");
        return;
    }

    // Validate message length
    if (message.length < 10) {
        alert("Message should be at least 10 characters long.");
        return;
    }

    const templateParams = {
        name: name,
        email: email,
        message: message,
    };

    emailjs.send(
        "service_h3tonx8",
        "template_apmwlxj",
        templateParams
    )
    .then(function(response) {
        alert("Message sent successfully!");
        document.getElementById("contact-form").reset();
    })
    .catch(function(error) {
        alert("Failed to send message.");
        console.log(error);
    });
}